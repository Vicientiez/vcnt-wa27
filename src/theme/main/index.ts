import {createTheme, type PaletteMode} from '@mui/material/styles';
import dark, {shadow as darkShadow} from '../colors/dark.ts'
import light, {shadow as lightShadow} from '../colors/light.ts'
import type {PaletteType} from "./type.ts";
import MuiButton from "../elements/MuiButton.ts";
import MuiAppBar from "../elements/MuiAppBar.ts";
import MuiListItem from "../elements/MuiListItem.ts";
import MuiListItemButton from "../elements/MuiListItemButton.ts";
import type {Theme} from "@mui/material";
import MuiIconButton from "../elements/MuiIconButton.ts";
import MuiTypography from "../elements/MuiTypography.ts";
import MuiAvatar from "../elements/MuiAvatar.ts";
import MuiPaper from "../elements/MuiPaper.ts";
import MuiLinearProgress from "../elements/MuiLinearProgress.ts";
import MuiCard from "../elements/MuiCard.ts";
import MuiCardHeader from "../elements/MuiCardHeader.ts";
import MuiChip from "../elements/MuiChip.ts";
import MuiPagination from "../elements/MuiPagination.ts"
import MuiPaginationItem from "../elements/MuiPaginationItem.ts";
import MuiTableHead from "../elements/MuiTableHead.ts";

const palette: PaletteType =  { light, dark }

export const shadow = (theme: Theme, radius: number, inset: boolean = false) =>
    theme.palette.mode === 'dark'
    ? `${ radius }px ${ radius }px 10px ${ darkShadow.shadow }${ inset ? '00' : '' }, -${ radius }px -${ radius }px 10px ${ darkShadow.highlight }${ inset ? '00' : '' }, ${ radius }px ${ radius }px 10px ${ darkShadow.shadow }${ inset ? '' : '00' } inset, -${ radius }px -${ radius }px 10px ${ darkShadow.highlight }${ inset ? '' : '00' } inset`
    : `${ radius }px ${ radius }px 10px ${ lightShadow.shadow }${ inset ? '00' : '' }, -${ radius }px -${ radius }px 10px ${ lightShadow.highlight }${ inset ? '00' : '' }, ${ radius }px ${ radius }px 10px ${ lightShadow.shadow }${ inset ? '' : '00' } inset, -${ radius }px -${ radius }px 10px ${ lightShadow.highlight }${ inset ? '' : '00' } inset`

const base = (mode: PaletteMode = 'dark') => createTheme({
    palette :
    {
        ...(palette[mode] || { }),
    },
    typography:
    {
        fontFamily: '"Montserrat", sans-serif',
    },
    components:
    {
        MuiCssBaseline:
        {
            styleOverrides: theme =>
            ({
                body: { color: theme.palette.text.primary }
            })
        }
    }
})
const style = (mode: PaletteMode = 'light') => createTheme(base(mode),
({
    components:
    {
        MuiButton,
        MuiAppBar,
        MuiListItem,
        MuiListItemButton,
        MuiIconButton,
        MuiTypography,
        MuiAvatar,
        MuiPaper,
        MuiLinearProgress,
        MuiCard,
        MuiCardHeader,
        MuiChip,
        MuiPagination,
        MuiPaginationItem,
        MuiTableHead
        // MuiToolbar
        // MuiSwitch:
        // {
        //     styleOverrides:
        //         {
        //             root:
        //                 {
        //                     width: w,
        //                     height: h + 2,
        //                     padding: 0,
        //                     overflow: 'hidden',
        //                     clear: 'left',
        //
        //                     '&:active':
        //                         {
        //                             '& .MuiSwitch-thumb':
        //                                 {
        //                                     width: h + (w /10),
        //                                 },
        //                             '& .MuiSwitch-switchBase.Mui-checked':
        //                                 {
        //                                     marginLeft: -2 - (w /10),
        //                                 },
        //                         },
        //
        //                     '& .MuiSwitch-switchBase':
        //                         {
        //                             padding: 0,
        //                             color: 'transparent !important',
        //                             border: `1px transparent solid`,
        //                             background: 'transparent !important',
        //
        //                             '&.Mui-checked':
        //                                 {
        //                                     transformOrigin: 'right center',
        //                                     transform: `translateX(${ w - h - 2 }px)`,
        //
        //                                     '& + .MuiSwitch-track':
        //                                         {
        //                                             opacity: 1,
        //                                             border: 0,
        //                                         },
        //                                 },
        //                             '&.Mui-focusVisible .MuiSwitch-thumb':
        //                                 {
        //                                     border: `6px solid ${ lighten(base(mode).palette.background.paper, 0.1) }`,
        //                                 },
        //                             '&.Mui-disabled .MuiSwitch-thumb':
        //                                 {
        //                                     background: mode === 'dark' ? lighten(base(mode).palette.background.default, 0.2) : darken(base(mode).palette.background.paper, 0.03),
        //                                     width: h - 2,
        //                                 },
        //                             '&.Mui-disabled + .MuiSwitch-track':
        //                                 {
        //                                     background: mode === 'dark' ? lighten(base(mode).palette.background.paper, 0.3) : darken(base(mode).palette.background.default, 0.5),
        //
        //                                 },
        //                         },
        //                     '& .MuiSwitch-thumb':
        //                         {
        //                             boxSizing: 'border-box',
        //                             width: h - 2,
        //                             height: h - 2,
        //
        //
        //                             marginTop: 1,
        //                             marginLeft: 1,
        //
        //                             borderRadius: 25,
        //
        //
        //                             background: mode === 'dark' ? lighten(base(mode).palette.background.default, 0.1) : base(mode).palette.background.default,
        //                         },
        //
        //                     '& .MuiSwitch-track':
        //                         {
        //                             borderRadius: (h + 2) / 2,
        //                             background: mode === 'dark' ? lighten(base(mode).palette.background.paper, 0.2) : darken(base(mode).palette.background.paper, 0.1),
        //                             opacity: 1,
        //                             boxShadow: isDark(mode) ?
        //                                 'rgba(50, 50, 93, 0.5) 0px 6px 12px -2.4px inset, rgba(0, 0, 0, 0.9) 0px 3.6px 7.2px -3.6px inset' :
        //                                 'rgba(50, 50, 93, 0.25) 0px 3px 6px -1.2px inset, rgba(0, 0, 0, 0.3) 0px 1.8px 3.6px -1.8px inset',
        //                         },
        //                 }
        //         }
        // },
        // MuiTypography:
        // {
        //     styleOverrides:
        //         {
        //             root:
        //                 {
        //                     color: base(mode).palette.primary.main,
        //                     textDecoration: 'none'
        //                 }
        //         }
        // },
        // MuiMenu:
        // {
        //     styleOverrides:
        //         {
        //             list:
        //                 {
        //                     padding: 0,
        //                 }
        //         }
        // },
        // MuiList:
        // {
        //     styleOverrides:
        //         {
        //             root:
        //                 {
        //                     padding: 0,
        //                 }
        //         }
        // },
        // MuiListItem:
        // {
        //     styleOverrides:
        //         {
        //             root:
        //                 {
        //                     padding: 0,
        //                 },
        //         }
        // },
        // MuiListItemText:
        // {
        //     styleOverrides:
        //         {
        //             root:
        //                 {
        //                     '& *':
        //                         {
        //                             whiteSpace: 'nowrap',
        //                             overflow: 'hidden',
        //                             textOverflow: 'ellipsis',
        //                             userSelect: 'none',
        //                         },
        //
        //                     [`& .${ listItemTextClasses.secondary }`]:
        //                         {
        //                             '& *':
        //                                 {
        //                                     color: `${ base(mode).palette.secondary.main }`,
        //                                 },
        //                         }
        //                 },
        //         }
        // },
        // MuiListItemIcon:
        // {
        //     styleOverrides:
        //         {
        //             root:
        //                 {
        //                     minWidth: 40,
        //                     color: 'inherit',
        //                 }
        //         }
        // },
        // MuiDialogTitle:
        // {
        //     styleOverrides:
        //         {
        //             root:
        //                 {
        //                     background: base(mode).palette.background.paper,
        //                     padding: base(mode).spacing(1, 2),
        //                 }
        //         }
        // },
        // MuiDialogContent:
        // {
        //     styleOverrides:
        //         {
        //             root:
        //                 {
        //                     background: base(mode).palette.background.paper,
        //                     padding: base(mode).spacing(1, 2),
        //                 }
        //         }
        // },
        // MuiDialogContentText:
        // {
        //     styleOverrides:
        //         {
        //             root:
        //                 {
        //                     userSelect: 'none'
        //                 }
        //         }
        // },
        // MuiDialogActions:
        // {
        //     styleOverrides:
        //         {
        //             root:
        //                 {
        //                     background: base(mode).palette.background.paper,
        //                     padding: base(mode).spacing(0, 1, 0.5, 1),
        //                 },
        //
        //         }
        // },
        // MuiTableCell:
        // {
        //     styleOverrides:
        //     {
        //         root:
        //         {
        //             padding: base(mode).spacing(1),
        //         },
        //     }
        // }
    }
}))

export default style
