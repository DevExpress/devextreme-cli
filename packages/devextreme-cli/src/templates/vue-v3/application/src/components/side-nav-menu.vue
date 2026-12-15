<template>
  <div
    :class="[swatchClassName, 'side-navigation-menu']"
    @click="forwardClick"
  >
    <slot />
    <div class="menu-container">
      <dx-tree-view
        ref="treeViewRef"
        :items="items"
        key-expr="path"
        selection-mode="single"
        :focus-state-enabled="false"
        expand-event="click"
        @item-click="handleItemClick"
        width="100%"
      />
    </div>
  </div>
</template>

<script<%=#isTypeScript%> lang="ts"<%=/isTypeScript%>>
import DxTreeView<%=#isTypeScript%>, { type DxTreeViewTypes }<%=/isTypeScript%> from 'devextreme-vue/tree-view';
import { sizes } from '../utils/media-query';
import navigation from '../app-navigation';
import { onMounted, ref, watch<%=#isTypeScript%>, defineComponent<%=/isTypeScript%> } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { themeService } from '../theme-service';<%=#isTypeScript%>
import type { NavigationItem } from '../types';<%=/isTypeScript%>

export default <%=#isTypeScript%>defineComponent(<%=/isTypeScript%>{
  props: {
    compactMode: Boolean
  },
  setup(props, context) {
    const route = useRoute();
    const router = useRouter();

    const isLargeScreen = sizes()['screen-large'];
    const items = navigation.map((item<%=#isTypeScript%>: NavigationItem<%=/isTypeScript%>) => {
      if(item.path && !(/^\//.test(item.path))){
        item.path = `/${item.path}`;
      }
      return {...item, expanded: isLargeScreen}
    });

    const treeViewRef = ref<%=#isTypeScript%><InstanceType<typeof DxTreeView> | null><%=/isTypeScript%>(null);
    const swatchClassName = ref('');

    function forwardClick (...args<%=#isTypeScript%>: unknown[]<%=/isTypeScript%>) {
      context.emit("click", args);
    }

    function handleItemClick(e<%=#isTypeScript%>: DxTreeViewTypes.ItemClickEvent<NavigationItem><%=/isTypeScript%>) {
      if (!e.itemData<%=#isTypeScript%>?<%=/isTypeScript%>.path || props.compactMode) {
        return;
      }
      router.push(e.itemData.path);

      const pointerEvent = e.event;
      pointerEvent<%=#isTypeScript%>?<%=/isTypeScript%>.stopPropagation();
    }

    function updateSelection () {
      if (!treeViewRef.value || !treeViewRef.value.instance) {
        return;
      }

      treeViewRef.value.instance.selectItem(route.path);
      treeViewRef.value.instance.expandItem(route.path);
    }

    onMounted(() => {
      updateSelection();
      if (props.compactMode) {
        treeViewRef.value<%=#isTypeScript%>!<%=/isTypeScript%>.instance.collapseAll();
      }
    });


    watch(
      () => route.path,
      () => {
        updateSelection();
      }
    );

    watch(
      () => themeService.isDark,
      () => {
        swatchClassName.value = themeService.isDark.value ? 'dx-swatch-additional-dark' : 'dx-swatch-additional';
      },
      { immediate: true }
    );

    watch(
      () => props.compactMode,
      () => {
        if (props.compactMode) {
          treeViewRef.value<%=#isTypeScript%>!<%=/isTypeScript%>.instance.collapseAll();
        } else {
          updateSelection();
        }
      }
    );

    return {
      treeViewRef,
      items,
      forwardClick,
      handleItemClick,
      updateSelection,
      swatchClassName,
    };
  },
  components: {
    DxTreeView
  }
}<%=#isTypeScript%>)<%=/isTypeScript%>;
</script>

<style lang="scss">
@use "../variables.scss" as *;
@use "../dx-styles.scss" as *;

.dx-swatch-additional, .dx-swatch-additional-dark {
  &.side-navigation-menu {
    display: flex;
    flex-direction: column;
    min-height: 100%;
    height: 100%;
    width: 250px !important;
    background-color: var(--base-bg);

    .menu-container {
      min-height: 100%;
      display: flex;
      flex: 1;

      .dx-treeview {
        // ## Long text positioning
        white-space: nowrap;
        // ##

        .dx-treeview-node-container:empty {
          display: none;
        }

        // ## Icon width customization
        .dx-treeview-item {
          padding-left: 0;
          border-radius: 0;
          flex-direction: row-reverse;

          .dx-icon {
            width: $side-panel-min-width !important;
            margin: 0 !important;
          }
        }

        // ##

        // ## Arrow customization
        .dx-treeview-node {
          padding: 0 0 !important;
        }

        .dx-treeview-toggle-item-visibility {
          right: 10px;
          left: auto;
        }

        .dx-rtl .dx-treeview-toggle-item-visibility {
          left: 10px;
          right: auto;
        }
        // ##

        // ## Item levels customization
        .dx-treeview-node {
          &[aria-level="1"] {
            font-weight: bold;
          }

          &[aria-level="2"] .dx-treeview-item-content {
            font-weight: normal;
            padding: 0 $side-panel-min-width;
          }
        }
        // ##
      }
    }
  }
}
</style>
