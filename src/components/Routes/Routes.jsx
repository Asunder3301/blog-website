import { App } from "../App/App.jsx";
import { Home } from "../Home/Home.jsx";
import { Post } from "../Post/Post.jsx";

const routes = [
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: "post/:postId", element: <Post /> },
    ],
  },
];

export default routes;
