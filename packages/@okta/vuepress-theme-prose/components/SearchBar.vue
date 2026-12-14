<template>
  <div class="search--wrapper">
    <div
      class="SearchBox"
      data-search-bar
      data-pipeline="developer-okta-com"
    >
      <div class="search--form">
        <div class="CoveoOmnibox" />
      </div>
      <div
        class="CoveoAnalytics"
        data-auto-push-to-gtm-data-layer="true"
      />
    </div>
  </div>
</template>

<script>
export default {
  mounted() {
    const isSearchPage = window.location.pathname === "/search/";
    if (!isSearchPage) {
      import("../util/coveo/init").then(({ initSearchBar }) => initSearchBar());
    }
  }
};
</script>
