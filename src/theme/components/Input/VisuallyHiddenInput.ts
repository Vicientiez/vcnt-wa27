import { styled } from "@mui/material";

const VisuallyHiddenInput = styled('input')(() =>
({
    clip: 'rect(0 0 0 0)',
    clipPath: 'inset(50%)',
    overflow: 'hidden',
    position: 'absolute',
    whiteSpace: 'nowrap',
}))

export default VisuallyHiddenInput