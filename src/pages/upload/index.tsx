import {Stack} from "@mui/material";
import {useParams} from "react-router-dom";
import {type ChangeEvent} from "react";

const Upload = () =>
{
    const { id } = useParams()

    // useEffect(() =>
    // {
    //     console.log(id)
    // }, [])

    const onChange = (event: ChangeEvent<HTMLInputElement>) =>
    {
        const file = event.target.files?.[0]

        if (file)
        {
            const link = URL.createObjectURL(file)

            alert(`Hộp ${ id }, hình ảnh ${ link }`)
        }

    }


    return <Stack spacing={ 1 }>
        <input type='file' accept="image/*" capture="environment" onChange={ onChange } />
    </Stack>
}

export default Upload