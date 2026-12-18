<template>
  <div class="header-nav">
    <SmartLink
      :item="{ link: '/' }"
      classes="header-nav--logo"
    >
      <img
        src="/img/logotype.svg"
        alt="Okta developer logotype"
      >
    </SmartLink>
    <HeaderNavItem
      v-for="link in appContext.treeNavDocs"
      :key="link.title"
      :link="link"
    />
  </div>
</template>

<script>

export default {
  name: "HeaderNav",
  components: {
    SmartLink: () => import("../components/SmartLink.vue"),
    HeaderNavItem: () => import("../components/HeaderNavItem.vue")
  },
  inject: ["appContext"]
}
</script>
