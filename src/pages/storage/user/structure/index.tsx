import {Stack} from "@mui/material";
import {Fragment} from "react";
import Filter from "../../main/view/Filter.tsx";
import Storage from "../../main/view/Storage.tsx";
import Table from "../main/Table.tsx";

const User = () =>
{
    return <Fragment>
        <Stack sx={{ height: '100%' }} spacing={ 2 }>
            <Storage/>
            <Table/>
            <Filter/>
            {/*<Suspense fallback={ <LoadingElement/> }>*/}
            {/*    <Container/>*/}
            {/*</Suspense>*/}
            {/*<Paging/>*/}
        </Stack>
    </Fragment>
}

export default User