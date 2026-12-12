import { createRoot } from "react-dom/client"
import store from "../../config/redux/store"
import { Provider } from "react-redux"
import BaseProviders from "../providers/base/BaseProviders.tsx"

createRoot(document.getElementById("root")!).render( <Provider store={ store }><BaseProviders/></Provider>)