/**
 * Search bar backed by Typesense (docusaurus-theme-search-typesense).
 *
 * Based on the theme's own SearchBar (docusaurus-theme-search-typesense 0.27.0,
 * src/theme/SearchBar/index.tsx). Local differences:
 * - search results get the product name in the section title ("CompuTec WMS > User Guide"),
 * - the "See all results" link is built here, because the theme's useSearchPage hook is not exported,
 * - no DocsPreferredVersionContextProvider wrapper: the Layout already provides it, and a nested
 *   provider would keep its own (stale) preferred version for the contextual filters.
 */
import React, {useCallback, useMemo, useRef, useState, type ReactNode} from 'react';
import {createPortal} from 'react-dom';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import {useHistory} from '@docusaurus/router';
import {isRegexpStringMatch} from '@docusaurus/theme-common';
import {useBaseUrlUtils} from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Translate from '@docusaurus/Translate';
import translations from '@theme/SearchTranslations';
// The package's .d.ts declares this hook as useTypesenseContextualFacetFilters,
// but 0.27.0 exports it as useTypesenseContextualFilters (returns a filter_by string).
// @ts-expect-error mismatched declaration in docusaurus-theme-search-typesense 0.27.0
import {useTypesenseContextualFilters} from 'docusaurus-theme-search-typesense/client';
import {DocSearchButton, useDocSearchKeyboardEvents} from 'typesense-docsearch-react';
import type {DocSearchModal as DocSearchModalType, DocSearchModalProps} from 'typesense-docsearch-react';
import type {AutocompleteState} from '@algolia/autocomplete-core';
import type {ThemeConfig} from 'docusaurus-theme-search-typesense';

type TypesenseThemeConfig = ThemeConfig['typesense'];

// The hit shape the modal renders: Typesense fields are flat ("hierarchy.lvl0").
type SearchHit = {
  url: string;
  _highlightResult?: Record<string, {value?: string} | undefined>;
  [key: string]: unknown;
};

const projectNames = {
  processforce: {short: 'ProcessForce', full: 'CompuTec ProcessForce'},
  pdc: {short: 'PDC', full: 'CompuTec PDC'},
  wms: {short: 'WMS', full: 'CompuTec WMS'},
  labels: {short: 'Labels', full: 'CompuTec Labels'},
  appengine: {short: 'AppEngine', full: 'CompuTec AppEngine'},
  premium: {short: 'Premium', full: 'CompuTec Premium'},
  webup: {short: 'WebUp', full: 'CompuTec WebUp'},
} as const;

let DocSearchModal: typeof DocSearchModalType | null = null;

function importDocSearchModalIfNeeded(): Promise<void> {
  if (DocSearchModal) {
    return Promise.resolve();
  }
  return Promise.all([
    import('typesense-docsearch-react/modal'),
    import('typesense-docsearch-react/style'),
    import('./styles.css'),
  ]).then(([{DocSearchModal: Modal}]) => {
    DocSearchModal = Modal;
  });
}

/**
 * Prefixes the section title with the product name taken from the URL
 * (/docs/<product>/...). Returns new objects, so running it again on the
 * same hits never adds the prefix twice.
 */
function withProductTitle(item: SearchHit): SearchHit {
  const product = item.url.match(/\/docs\/([^/]*)\//)?.[1] as keyof typeof projectNames | undefined;
  const lvl0 = item._highlightResult?.['hierarchy.lvl0'];
  if (!product || !(product in projectNames) || !lvl0?.value) {
    return item;
  }

  const current = lvl0.value.replaceAll('<mark>', '').replaceAll('</mark>', '');
  const {short, full} = projectNames[product];
  const value = current === short ? full : `${full} > ${current}`;

  return {
    ...item,
    _highlightResult: {...item._highlightResult, 'hierarchy.lvl0': {...lvl0, value}},
  };
}

function Hit({hit, children}: {hit: {url: string}; children: ReactNode}) {
  return <Link to={hit.url}>{children}</Link>;
}

function ResultsFooter({
  state,
  searchPagePath,
  onClose,
}: {
  state: AutocompleteState<Record<string, unknown>>;
  searchPagePath: string;
  onClose: () => void;
}) {
  const {withBaseUrl} = useBaseUrlUtils();
  const to = withBaseUrl(`/${searchPagePath}?q=${encodeURIComponent(state.query)}`);

  return (
    <Link to={to} onClick={onClose}>
      <Translate id="theme.SearchBar.seeAll" values={{count: state.context.nbHits as number}}>
        {'See all {count} results'}
      </Translate>
    </Link>
  );
}

function DocSearch({
  contextualSearch,
  externalUrlRegex,
  searchPagePath,
  typesenseCollectionName,
  typesenseServerConfig,
  typesenseSearchParameters: configSearchParameters,
}: TypesenseThemeConfig) {
  const contextualFilters = useTypesenseContextualFilters() as string;
  const configFilters = configSearchParameters?.filter_by ?? '';
  const filterBy = contextualSearch
    ? [contextualFilters, configFilters].filter(Boolean).join(' && ')
    : configFilters;

  const typesenseSearchParameters = useMemo(
    () => ({filter_by: filterBy, ...configSearchParameters}),
    [filterBy, configSearchParameters],
  );

  const {withBaseUrl} = useBaseUrlUtils();
  const history = useHistory();
  const searchContainer = useRef<HTMLDivElement | null>(null);
  const searchButtonRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [initialQuery, setInitialQuery] = useState<string | undefined>(undefined);

  const onOpen = useCallback(() => {
    importDocSearchModalIfNeeded().then(() => {
      searchContainer.current = document.createElement('div');
      document.body.insertBefore(searchContainer.current, document.body.firstChild);
      setIsOpen(true);
    });
  }, []);

  const onClose = useCallback(() => {
    setIsOpen(false);
    searchContainer.current?.remove();
    searchButtonRef.current?.focus();
    setInitialQuery(undefined);
  }, []);

  const onInput = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === 'f' && (event.metaKey || event.ctrlKey)) {
        // Leave the browser's own Ctrl+F alone.
        return;
      }
      // Prevents the key from being typed twice into the modal input.
      event.preventDefault();
      setInitialQuery(event.key);
      onOpen();
    },
    [onOpen],
  );

  const navigator = useRef({
    navigate({itemUrl}: {itemUrl?: string}) {
      // Results may point to another domain, which the router cannot serve.
      if (isRegexpStringMatch(externalUrlRegex, itemUrl)) {
        window.location.href = itemUrl!;
      } else {
        history.push(itemUrl!);
      }
    },
  }).current;

  const transformItems = useRef((items: SearchHit[]) =>
    items.map((item) => {
      if (isRegexpStringMatch(externalUrlRegex, item.url)) {
        return item;
      }
      // Absolute production URLs become relative, so they also work on other hosts.
      const url = new URL(item.url);
      return withProductTitle({
        ...item,
        url: withBaseUrl(`${url.pathname}${url.search}${url.hash}`),
      });
    }),
  ).current;

  const resultsFooterComponent = useMemo(
    () =>
      ({state}: {state: AutocompleteState<Record<string, unknown>>}) => (
        <ResultsFooter state={state} searchPagePath={searchPagePath as string} onClose={onClose} />
      ),
    [searchPagePath, onClose],
  );

  useDocSearchKeyboardEvents({isOpen, onOpen, onClose, onInput, searchButtonRef});

  const serverOrigin = typesenseServerConfig.nodes?.[0];

  return (
    <>
      {serverOrigin && 'host' in serverOrigin && (
        <Head>
          {/* Lets the browser open the connection to the search host early. */}
          <link
            rel="preconnect"
            href={`${serverOrigin.protocol}://${serverOrigin.host}`}
            crossOrigin="anonymous"
          />
        </Head>
      )}

      <DocSearchButton
        onTouchStart={importDocSearchModalIfNeeded}
        onFocus={importDocSearchModalIfNeeded}
        onMouseOver={importDocSearchModalIfNeeded}
        onClick={onOpen}
        ref={searchButtonRef}
        translations={translations.button}
      />

      {isOpen &&
        DocSearchModal &&
        searchContainer.current &&
        createPortal(
          <DocSearchModal
            onClose={onClose}
            initialScrollY={window.scrollY}
            initialQuery={initialQuery}
            navigator={navigator as DocSearchModalProps['navigator']}
            transformItems={transformItems as unknown as DocSearchModalProps['transformItems']}
            hitComponent={Hit as DocSearchModalProps['hitComponent']}
            {...(searchPagePath && {
              resultsFooterComponent:
                resultsFooterComponent as unknown as DocSearchModalProps['resultsFooterComponent'],
            })}
            typesenseCollectionName={typesenseCollectionName}
            typesenseServerConfig={typesenseServerConfig}
            typesenseSearchParameters={typesenseSearchParameters}
            placeholder={translations.placeholder}
            translations={translations.modal as DocSearchModalProps['translations']}
          />,
          searchContainer.current,
        )}
    </>
  );
}

export default function SearchBar(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  const config = (siteConfig.themeConfig as Partial<ThemeConfig>).typesense;
  if (!config?.typesenseServerConfig) {
    // Search off for this build (no search key): config/docusaurus.base.ts leaves out the server.
    return null;
  }
  return <DocSearch {...config} />;
}
