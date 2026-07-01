import SignIn from '@/component/auth/SignIn.vue';
import SignUp from '@/component/auth/Signup.vue';
import Dashboard from '@/component/pages/Dashboard.vue';
import profile from '@/component/auth/profile.vue';
import { createRouter, createWebHistory } from 'vue-router';

import Navbar from '@/component/include/Navbar.vue';
import Sidebar from '@/component/include/Sidebar.vue';
import ControlSidebar from '@/component/include/ControlSidebar.vue';
import Footer from '@/component/include/Footer.vue';

const routes = [
    {
        path: '/signin',
        name: 'SignIn',
        component: SignIn
    },
    {
        path: '/signup',
        name: 'SignUp',
        component: SignUp
    },
    {
        path: '/dashboard',
        name: 'Dashboard',
        components: {
            navbar: Navbar,
            sidebar: Sidebar,
            control_sidebar: ControlSidebar,
            footer: Footer,
            default: Dashboard
        }
    },
    {
        path: '/profile',
        name: 'Profile',
        components: {
            navbar: Navbar,
            sidebar: Sidebar,
            control_sidebar: ControlSidebar,
            footer: Footer,
            default: profile
        }
    },
    {
        path: '/:(path.*)*',
        redirect: {'name': 'SignIn'}
    }

];

const router = createRouter({
    history: createWebHistory(),
    routes
});

export default router;