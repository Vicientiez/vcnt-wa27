import {Box, Divider, Stack, styled, Tooltip, Typography} from "@mui/material"
import {shadow} from "../../theme/main";
import {darken, lighten} from "@mui/material/styles";
import WhiteSpace from "../../theme/elements/Span/WhiteSpace.ts";

interface StackedProgressItem
{
    label: string
    value: number
    color: string
}
interface StackedProgressProps
{
    data?: StackedProgressItem[]
    total?: number
    disableTooltip?: boolean
}
interface DotProps
{
    color: string
}
interface BarProps extends DotProps
{
    percent: number
}

interface HelperProps
{
    children: StackedProgressItem
}
interface ItemProps extends HelperProps
{
    disableTooltip?: boolean
    total: number
}
const Bar = styled(Box, { shouldForwardProp: prop => prop !== 'percent' && prop !== 'color' })<BarProps>(({ theme, percent, color }) =>
({
    width: `${ percent }%`,
    background: color,
    transition: theme.transitions.create(['background'], { duration: theme.transitions.duration.enteringScreen, easing: theme.transitions.easing.easeInOut }),

    "&:hover":
    {
        background: darken(color, 0.3),
        ...theme.applyStyles('dark', {
            background: lighten(color, 0.3),
        }),
    }
}))

const Dot = styled(Box, { shouldForwardProp: prop => prop !== 'color' })<DotProps>(({ theme, color }) =>
({
    width: theme.spacing(2),
    height: theme.spacing(2),
    borderRadius: theme.spacing(2),
    background: color
}))
const Container = styled(Stack)(({ theme }) =>
({
    width: "100%",
    height: theme.spacing(2),
    overflow: "hidden",
    borderRadius: theme.spacing(2),
    boxShadow: shadow(theme, 3, true),
}))

const Item = ({ total, disableTooltip, children }: ItemProps) =>
{
    const percent = total > 0 ? (children.value / total) * 100 : 0

    return disableTooltip ?
    <Bar percent={ percent } color={ children.color }/> :
    <Tooltip title={`${ children.label }: ${ children.value } (${ percent.toFixed(1) }%)`} arrow disableInteractive>
        <Bar percent={ percent } color={ children.color }/>
    </Tooltip>
}

const Helper = ({ children }: HelperProps) =>
{
    return  <Stack direction='row' spacing={ 1 } sx={{ alignItems: 'center' }}>
        <Dot color={ children.color } />
        <Typography variant="caption" sx={{ flexGrow: 1 }}>
            { children.label }
        </Typography>
        <Typography variant="caption">
            { children.value }
        </Typography>
    </Stack>
}

const StackedProgress = ({ data = [], total = 0, disableTooltip = false }: StackedProgressProps) =>
{
    const renderItem = () => data.map((item, index) => <Item total={ total } key={ index } disableTooltip={ disableTooltip }>{ item }</Item>)
    const renderHelper = () => data.map((item, index) => <Helper key={ index }>{ item }</Helper>)

    const displayHelper = () => !disableTooltip &&
    <Stack spacing={ 1 }>
        { renderHelper() }
        <Divider />
        <Stack direction='row'>
            <WhiteSpace/>
            <Typography>
                0 / { total }
            </Typography>
        </Stack>
    </Stack>

    return <Stack sx={{ width: "100%" }} spacing={ 2 }>
        <Container direction='row' spacing={ 0.5 }>
            { renderItem() }
        </Container>
        { displayHelper() }
    </Stack>
}

export default StackedProgress