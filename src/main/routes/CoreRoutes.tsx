import {Route, Routes} from 'react-router-dom'
// import SignedContainer from "./SignedContainer.jsx";
import {useData} from "../providers/main";
import LoadingPage from "../pages/LoadingPage.tsx";
import BaseContainer from "../containers/BaseContainer.tsx";
// import {useDirection} from "../providers/signed/DirectionProvider.jsx";
// import {flattenNodes} from "../../../config/text/convert.js";
// import NotFoundPage from "../fragment/NotFoundPage.jsx";
// import {useData} from "../providers/signed/DataProvider.jsx";
// import LoadingPage from "../fragment/LoadingPage.jsx";

const CoreRoutes = () =>
{
    const { isRoutesReady } = useData()
    // const { all } = useDirection() || { all : () => [] }

    // const list = flattenNodes(all(true))


    // const renderInsertableRoutes = () => list.filter(value => Boolean(value.insertable)).map((value, index) =>
    //     <Route key={ index } path={ `${ value.path.url }/new` } element={ value.insertable }/>)
    // const renderEditorRoutes = () => list.filter(value => Boolean(value.editable)).map((value, index) =>
    //     <Route key={ index } path={ `${ value.path.url }/:id` } element={ value.editable }/>)
    // const renderMainRoutes = (directions = all(true)) => directions.map((value, index) =>
    //     <Route key={ index } path={ value.path.url } element={ value.element }>
    //         { value.children && renderMainRoutes(value.children) }
    //     </Route>)

    return !isRoutesReady ? <LoadingPage/> :
    <Routes>
        <Route path='/' element={ <BaseContainer/> }>
            {/*{ renderMainRoutes() }*/}
            {/*{ renderInsertableRoutes() }*/}
            {/*{ renderEditorRoutes() }*/}
            {/*<Route path='/*' element={<NotFoundPage/>}/>*/}
        </Route>
    </Routes>
}

export default CoreRoutes