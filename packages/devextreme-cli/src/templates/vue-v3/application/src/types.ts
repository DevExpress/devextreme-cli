import type { Component } from 'vue';
import type { DxDrawerTypes } from 'devextreme-vue/drawer';
import type appInfo from './app-info';

export interface User {
  email: string;
  avatarUrl: string;
}

export interface NavigationItem {
  text: string;
  path?: string;
  icon?: string;
  expanded?: boolean;
  items?: NavigationItem[];
}

export interface DrawerOptions {
  menuMode: DxDrawerTypes.OpenedStateMode;
  menuRevealMode: DxDrawerTypes.RevealMode;
  minMenuSize: number;
  maxMenuSize?: number;
  closeOnOutsideClick: boolean;
  shaderEnabled: boolean;
}

declare module 'vue' {
  interface ComponentCustomProperties {
    $appInfo: typeof appInfo;
  }
}

declare module 'vue-router' {
  interface RouteMeta {
    requiresAuth?: boolean;
    layout?: Component;
    title?: string;
    description?: string;
  }
}
