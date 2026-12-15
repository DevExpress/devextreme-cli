import auth from "./auth";
import { createRouter, createWebHashHistory } from "vue-router";

<%=^empty%>import Home from "./views/home-page.vue";
import Profile from "./views/profile-page.vue";
import Tasks from "./views/tasks-page.vue";
<%=/empty%>import defaultLayout from "./layouts/<%=layout%>.vue";
import simpleLayout from "./layouts/single-card.vue";

const router = createRouter({
  routes: [<%=#empty%>
    {
      path: "/",
      meta: {
        layout: defaultLayout
      }
    },<%=/empty%><%=^empty%>
    {
      path: "/home",
      name: "home",
      meta: {
        requiresAuth: true,
        layout: defaultLayout
      },
      component: Home
    },
    {
      path: "/profile",
      name: "profile",
      meta: {
        requiresAuth: true,
        layout: defaultLayout
      },
      component: Profile
    },
    {
      path: "/tasks",
      name: "tasks",
      meta: {
        requiresAuth: true,
        layout: defaultLayout
      },
      component: Tasks
    },<%=/empty%>
    {
      path: "/login-form",
      name: "login-form",
      meta: {
        requiresAuth: false,
        layout: simpleLayout,
        title: "Sign In"
      },
      component: () => import("./views/login-form.vue")
    },
    {
      path: "/reset-password",
      name: "reset-password",
      meta: {
        requiresAuth: false,
        layout: simpleLayout,
        title: "Reset Password",
        description: "Please enter the email address that you used to register, and we will send you a link to reset your password via Email."
      },
      component: () => import("./views/reset-password-form.vue")
    },
    {
      path: "/create-account",
      name: "create-account",
      meta: {
        requiresAuth: false,
        layout: simpleLayout,
        title: "Sign Up"
      },
      component: () => import("./views/create-account-form.vue"),
    },
    {
      path: "/change-password/:recoveryCode",
      name: "change-password",
      meta: {
        requiresAuth: false,
        layout: simpleLayout,
        title: "Change Password"
      },
      component: () => import("./views/change-password-form.vue")
    },<%=^empty%>
    {
      path: "/",
      redirect: "/home"
    },
    {
      path: "/recovery",
      redirect: "/home"
    },
    {
      path: "/:pathMatch(.*)*",
      redirect: "/home"
    }<%=/empty%><%=#empty%>
    {
      path: "/:pathMatch(.*)*",
      redirect: "/"
    }<%=/empty%>
  ],
  history: createWebHashHistory()
});

router.beforeEach((to, from, next) => {

  if (to.name === "login-form" && auth.loggedIn()) {
    next({ name: "home" });
  }

  if (to.matched.some(record => record.meta.requiresAuth)) {
    if (!auth.loggedIn()) {
      next({
        name: "login-form",
        query: { redirect: to.fullPath }
      });
    } else {
      next();
    }
  } else {
    next();
  }
});

export default router;
