import {Route, Routes} from 'react-router-dom'
import {useData, useDirection} from "../providers/main";
import LoadingPage from "../pages/LoadingPage.tsx";
import BaseContainer from "../containers/BaseContainer.tsx";
import {flattenNodes} from "../../config/text/convert.ts";
import NotFoundPage from "../pages/NotFoundPage.tsx";
import {Fragment} from "react";


const CoreRoutes = () =>
{
    const { isRoutesReady } = useData()
    const { all } = useDirection()

    const list = flattenNodes(all(true))


    const renderInsertableRoutes = () => list.filter(value => Boolean(value.insertable)).map((value, index) =>
    <Route key={ index } path={ `${ value.path.url }/new` } element={ value.insertable }/>)
    const renderEditorRoutes = () => list.filter(value => Boolean(value.editable)).map((value, index) =>
    <Route key={ index } path={ `${ value.path.url }/:id` } element={ value.editable }/>)
    const renderMainRoutes = (directions = all(true)) => directions.map((value, index) =>
    <Fragment key={ index }>
        { value.children && renderMainRoutes(value.children) }
        <Route key={ index } path={ value.path.url } element={ value.element }/>
    </Fragment>)

    return !isRoutesReady ? <LoadingPage/> :
    <Routes>
        <Route path='/' element={ <BaseContainer/> }>
            { renderMainRoutes() }
            { renderInsertableRoutes() }
            { renderEditorRoutes() }
            <Route path='/*' element={ <NotFoundPage/> }/>
        </Route>
    </Routes>
}

export default CoreRoutes