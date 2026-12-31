import {Fragment} from "react";
import {Grid} from "@mui/material";
import Direction from "../../../config/directions/Direction.tsx";
import Item from "./Item.tsx";

const Storage = () =>
{
    const renderStorage = () => Direction.Storage.children?.map((direction, index) => <Item key={ index }>{ direction }</Item>)

    return <Fragment>
        <Grid container spacing={ 2 }>
            { renderStorage() }
        </Grid>
    </Fragment>
}

export default Storage