import Path from './Path'
import {lazy, type ReactNode, Suspense} from 'react'
import {convertToNestedPaths, flattenNodes} from "../text/convert.ts";
import DirectionArray from "./DirectionArray.ts";
import LoadingPage from "../../main/pages/LoadingPage.tsx";

const UnderConstructionPage = lazy(() => import('../../main/pages/UnderConstructionPage'))

const StoragePage = lazy(() => import('../../pages/storage/main/structure'))
const StorageUserPage = lazy(() => import('../../pages/storage/user/structure'))

const SettingPage = lazy(() => import('../../pages/setting'))

interface DirectionConstructor
{
    path: Path
    children?: Direction[]
    element?: ReactNode
    insertable?: ReactNode
    editable?: ReactNode
}

class Direction
{
    public readonly path: Path
    public readonly children?: Direction[]
    private readonly pElement: ReactNode
    private readonly pInsertable?: ReactNode
    private readonly pEditable?: ReactNode

    get element()
    {
        return this.pElement ? <Suspense fallback={ <LoadingPage/> }>{ this.pElement }</Suspense> : null
    }
    get insertable()
    {
        return this.pInsertable ? <Suspense fallback={ <LoadingPage/> }>{ this.pInsertable }</Suspense> : null
    }
    get editable()
    {
        return this.pEditable ? <Suspense fallback={ <LoadingPage/> }>{ this.pEditable }</Suspense> : null
    }

    private constructor({ path, children, element, insertable, editable }: DirectionConstructor)
    {
        this.path = path
        this.children = children
        this.pElement = element
        this.pInsertable = insertable
        this.pEditable = editable
    }

    public static get DashBoard()
    {
        const path = Path.DashBoard
        const element = <UnderConstructionPage/>
        return new Direction({ path, element })
    }
    public static get System()
    {
        const path = Path.System
        const element = <UnderConstructionPage/>
        return new Direction({ path, element })
    }

    public static get Storage()
    {
        const path = Path.Storage
        const element = <StoragePage/>
        const children = [Direction.StoragePost, Direction.StorageArt, Direction.StorageMusic, Direction.StorageApplication, Direction.StorageUser, Direction.StorageRole]
        return new Direction({ path, element, children })
    }
    public static get StoragePost()
    {
        const path = Path.StoragePost
        const element = <UnderConstructionPage/>
        const insertable = <UnderConstructionPage/>
        const editable = <UnderConstructionPage/>
        return new Direction({ path, element, insertable, editable })
    }
    public static get StorageArt()
    {
        const path = Path.StorageArt
        const element = <UnderConstructionPage/>
        const insertable = <UnderConstructionPage/>
        const editable = <UnderConstructionPage/>
        return new Direction({ path, element, insertable, editable })
    }
    public static get StorageMusic()
    {
        const path = Path.StorageMusic
        const element = <UnderConstructionPage/>
        const insertable = <UnderConstructionPage/>
        const editable = <UnderConstructionPage/>
        return new Direction({ path, element, insertable, editable })
    }
    public static get StorageApplication()
    {
        const path = Path.StorageApplication
        const element = <UnderConstructionPage/>
        const insertable = <UnderConstructionPage/>
        const editable = <UnderConstructionPage/>
        return new Direction({ path, element, insertable, editable })
    }
    public static get StorageUser()
    {
        const path = Path.StorageUser
        const element = <StorageUserPage/>
        const insertable = <UnderConstructionPage/>
        const editable = <UnderConstructionPage/>
        return new Direction({ path, element, insertable, editable })
    }
    public static get StorageRole()
    {
        const path = Path.StorageRole
        const element = <UnderConstructionPage/>
        const insertable = <UnderConstructionPage/>
        const editable = <UnderConstructionPage/>
        return new Direction({ path, element, insertable, editable })
    }

    public static get Setting()
    {
        const path = Path.Setting
        const element = <SettingPage/>
        return new Direction({ path, element })
    }

    public static VISIBLE: Direction[] = [Direction.DashBoard, Direction.Storage, Direction.System, Direction.Setting]
    public static FULL_ACCESS: Direction[] = [Direction.DashBoard, Direction.Storage, Direction.System, Direction.Setting]
    public static HIDDEN: Direction[] = []

    private static ALL = (requireAccess = false) => [...(requireAccess ? Direction.VISIBLE : Direction.FULL_ACCESS), ...Direction.HIDDEN]

    public static find(pathname: string): DirectionArray
    {
        const paths = pathname.split('/').slice(1)
        const nested = convertToNestedPaths(paths.map(value => `/${ value }`))
        const list = Array.from({ length : paths.length }).map((_, index) => ({ path: paths[index], url: nested[index] }))

        const output = new DirectionArray()

        list.reverse().forEach(value =>
        {
            const directions = flattenNodes(Direction.ALL(true))

            if (output[output.length - 1] && typeof output[output.length - 1] !== 'string')
            {
                const found = directions.find(node => node.path.isEqual(value.url))
                output.push(found || value.path)
            }
            else
            {
                const found = directions.filter(node => node.path.isEqual(value.url))
                if (found.length) output.push(...found.reverse())
                else output.push(value.path)
            }
        })

        return new DirectionArray(...output.reverse())
    }
}

export default Direction