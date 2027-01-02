import {Avatar, Card, CardActionArea, CardContent, CardHeader, Grid} from "@mui/material";
import {Link} from "react-router-dom";
import type Direction from "../../../../config/directions/Direction.tsx";
import StackedProgress from "../../../../theme/components/Progress/StackedProgress.tsx";

interface ItemProps
{
    children: Direction
}

const data = [
    { label: "Images", value: 3000, color: "#9239f1" },
    { label: "Videos", value: 1500, color: "#bd34d2" },
    { label: "Documents", value: 2000, color: "#EF9713" },
    { label: "Others", value: 2500, color: "#797979" }
]

const Item = ({ children }: ItemProps) =>
{
    return <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
        <Card>
            <CardActionArea component={ Link } to={ children.path.url }>
                <CardHeader avatar={ <Avatar><children.path.Icon/></Avatar> } title={ children.path.name } subheader={'20GB/100GB'}/>
                <CardContent>
                    <StackedProgress total={ 10000 } data={ data }/>
                </CardContent>
            </CardActionArea>
        </Card>
    </Grid>
}

export default Item