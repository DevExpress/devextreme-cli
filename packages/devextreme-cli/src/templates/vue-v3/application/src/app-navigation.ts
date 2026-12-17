<%=! Array<NavigationItem> instead of NavigationItem[]: "add view" looks for the array by its square brackets %>
<%=#isTypeScript%>import type { NavigationItem } from './types';

<%=/isTypeScript%>export default [<%=^empty%>
  {
    text: "Home",
    path: "/home",
    icon: "home"
  },
  {
    text: "Examples",
    icon: "folder",
    items: [
      {
        text: "Profile",
        path: "/profile"
      },
      {
        text: "Tasks",
        path: "/tasks"
      }
    ]
  }
  <%=/empty%>]<%=#isTypeScript%> satisfies Array<NavigationItem><%=/isTypeScript%>;
