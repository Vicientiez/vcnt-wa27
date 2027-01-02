import {Stack, styled, type Theme} from "@mui/material";
import type {ProviderProps} from "../providers/main/context.ts";
import MenuControl from "./MenuControl.tsx";
import {useContainer} from "../providers/main";

interface BodyProps
{
    open: boolean
}

const openedMixin = (theme: Theme) =>
({
    transition: theme.transitions.create(['transform'], { easing: theme.transitions.easing.sharp, duration: theme.transitions.duration.enteringScreen }),

    [theme.breakpoints.up('md')]:
    {
        transform: 'translateX(0)',
    },
    [theme.breakpoints.between('sm', 'md')]:
    {
        transform: 'translateX(0)',
        width: `calc(100% + 300px + ${ theme.spacing(6) })`,
        padding: theme.spacing(0, 2),
    },
    [theme.breakpoints.down('sm')]:
    {
        transform: 'translateX(0)',
        width: `calc(200% - ${ theme.spacing(4) })`,
        padding: theme.spacing(0, 0, 0, 4),
    },
})
const closedMixin = (theme: Theme) =>
({
    transition: theme.transitions.create(['transform'], { easing: theme.transitions.easing.sharp, duration: theme.transitions.duration.leavingScreen }),

    [theme.breakpoints.up('md')]:
    {
        transform: 'translateX(0)',
    },
    [theme.breakpoints.between('sm', 'md')]:
    {
        transform: `translateX(calc(-300px - ${ theme.spacing(8) }))`,
        width: `calc(100% + 300px + ${ theme.spacing(6) })`,
        padding: theme.spacing(0, 2),
    },
    [theme.breakpoints.down('sm')]:
    {
        transform: 'translateX(-50%)',
        width: `calc(200% - ${ theme.spacing(4) })`,
        padding: theme.spacing(0, 0, 0, 4),
    },
})
const Main = styled('main')(({ theme }) =>
({
    [theme.breakpoints.up( 'md')]:
    {
        margin: theme.spacing(0, 0, 0, 2),
        width: `calc(100% - 55px - ${ theme.spacing(6) })`,
    },
    [theme.breakpoints.down( 'md')]:
    {
        width: `100vw`,
        margin: theme.spacing(0, 0, 0, 2),
    },
    [theme.breakpoints.down( 'sm')]:
    {
        width: `100vw`,
        margin: theme.spacing(0, 0, 0, 2),
    },
}))

const Container = styled(Stack)(() =>
({
    height: '100%',
    overflow: 'hidden',
}))
const Slider = styled(Stack, { shouldForwardProp: prop => prop !== 'open' })<BodyProps>(({ theme, open }) =>
({
    overflow: 'hidden',
    height: `100%`,
    margin: theme.spacing(0, 0, 0, 0),

    ...(open ? openedMixin(theme) : closedMixin(theme)),
}))
const Holder = styled(Stack)(({ theme }) =>
({
    flexGrow: 1,
    height: '100%',
    width: `calc(100% - ${ theme.spacing(4) })`,

    overflow: 'auto',
    [theme.breakpoints.down( 'sm')]:
    {
        padding: theme.spacing(11, 2, 2,2)
    },
    [theme.breakpoints.up( 'sm')]:
    {
        padding: theme.spacing(12, 2, 2,2)
    },
}))

const Body = ({ children }: ProviderProps) =>
{
    const { menuControlOpen } = useContainer()

    return <Container>
        <Slider open={ menuControlOpen }  direction='row'>
            <MenuControl/>
            <Main>
                <Stack sx={{ height: '100%', width: '100%', overflow: 'hidden' }} >
                    {/*<Toolbar/>*/}
                    {/*<Controller/>*/}
                    <Holder>
                        { children }
                    </Holder>
                </Stack>
            </Main>
        </Slider>
    </Container>
}

export default Body