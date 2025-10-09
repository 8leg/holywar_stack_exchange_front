import { createRouter, createWebHistory } from 'vue-router';
import BoardList from '../components/BoardList.vue';
import BoardView from '../components/BoardView.vue'; // We will create this next

const routes = [
    // Route for the home page, showing all boards
    {
        path: '/',
        name: 'Home',
        component: BoardList,
    },
    // Route for a specific board's first page
    {
        path: '/boards/:boardname', // :boardname is a dynamic parameter
        name: 'Board',
        component: BoardView,
    },
    // Route for a specific board with a page number
    {
        path: '/boards/:boardname/:page', // :page is also a dynamic parameter
        name: 'BoardWithPage',
        component: BoardView,
    },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router;