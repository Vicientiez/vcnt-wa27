import {Route, Routes} from "react-router-dom";
// import {useLoader} from "../providers/unsigned/LoaderProvider.jsx";
import {lazy, Suspense} from "react";
import LoadingPage from "../pages/LoadingPage.jsx";
// import OAuth from "../../elements/sign/OAuth.jsx";

const CoreProviders = lazy(() => import("../providers/core/CoreProviders.tsx"))
// const SignIn = lazy(() => import("../../route/SignIn"))


const BaseRoutes = () =>
{
    // const { currentUser } = useLoader()

    return <Routes>
        {/*<Route path='/signin' element={ currentUser ? <Navigate to='/' replace/> : <Suspense fallback={ <LoadingPage/> }><SignIn/></Suspense> }/>*/}
        {/*<Route path='/oauth' element={ <OAuth/> }/>*/}
        {/*<Route path='/*' element={ currentUser ? <Suspense fallback={ <LoadingPage/> }><Providers/></Suspense> : <Navigate replace to='/signin'/> }/>*/}

        {/*<Route path='/signin' element={ currentUser ? <Navigate to='/' replace/> : <Suspense fallback={ <LoadingPage/> }><SignIn/></Suspense> }/>*/}
        <Route path='/*' element={ <Suspense fallback={ <LoadingPage/> }><CoreProviders/></Suspense> }/>
    </Routes>
}

export default BaseRoutes