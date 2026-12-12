import CoreRoutes from "../../routes/CoreRoutes.tsx";
import DataProvider from "./DataProvider.tsx";
import ContainerProvider from "./ContainerProvider.tsx";

const CoreProviders = () =>
{
    return <DataProvider>
        <ContainerProvider>
            {/*<DirectionProvider>*/}
                <CoreRoutes/>
            {/*</DirectionProvider>*/}
        </ContainerProvider>
    </DataProvider>
}

export default CoreProviders