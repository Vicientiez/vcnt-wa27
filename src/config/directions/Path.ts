import {
    DeveloperBoard as DashBoardIcon,
    Dns as StorageIcon,
    Feed as StoragePostIcon,
    Image as StorageArtIcon,
    InsertChart as StorageMusicIcon,
    DashboardRounded as StorageApplicationIcon,
    PeopleAlt as StorageUserIcon,
    TheaterComedy as StorageRoleIcon,

    LocalHospital,
    LocalHospitalTwoTone,
    QuestionMark,
    SensorWindow as SystemIcon,
    Settings as SettingIcon,
    type SvgIconComponent
} from '@mui/icons-material'

interface PathConstructor
{
    name: string
    url: string
    icon:
    {
        default: SvgIconComponent
        add: SvgIconComponent
    }
    color: string
}

class Path
{
    public readonly url: string
    public readonly name: string
    private readonly icon: { default: SvgIconComponent, add: SvgIconComponent }
    protected readonly pColor: string

    public get color()
    {
        return this.pColor || '#7D8291'
    }
    public get Icon(): SvgIconComponent
    {
        return this.icon?.default || QuestionMark
    }
    public get AddIcon(): SvgIconComponent
    {
        return this.icon?.add || LocalHospitalTwoTone
    }

    private constructor({ url, name, icon, color } : PathConstructor)
    {
        this.url = url
        this.name = name
        this.icon = icon
        this.pColor = color
    }

    public static get DashBoard()
    {
        const name = 'Tổng quan'
        const url = '/'
        const icon = { default: DashBoardIcon, add: LocalHospital }
        const color = '#7D8291'
        return new Path({ name, url, icon, color })
    }

    public static get Storage()
    {
        const name = 'Lưu trữ'
        const url = '/storage'
        const icon = { default: StorageIcon, add: LocalHospital }
        const color = '#7D8291'
        return new Path({ name, url, icon, color })
    }

    public static get StoragePost()
    {
        const name = 'Bài đăng'
        const url = `${ Path.Storage.url }/post`
        const icon = { default: StoragePostIcon, add: LocalHospital }
        const color = '#70E5FF'
        return new Path({ name, url, icon, color })
    }
    public static get StorageArt()
    {
        const name = 'Tác phẩm'
        const url = `${ Path.Storage.url }/art`
        const icon = { default: StorageArtIcon, add: LocalHospital }
        const color = '#70FFF1'
        return new Path({ name, url, icon, color })
    }
    public static get StorageMusic()
    {
        const name = 'Âm nhạc'
        const url = `${ Path.Storage.url }/music`
        const icon = { default: StorageMusicIcon, add: LocalHospital }
        const color = '#70FF9C'
        return new Path({ name, url, icon, color })
    }
    public static get StorageApplication()
    {
        const name = 'Ứng dụng'
        const url = `${ Path.Storage.url }/application`
        const icon = { default: StorageApplicationIcon, add: LocalHospital }
        const color = '#CEFF70'
        return new Path({ name, url, icon, color })
    }
    public static get StorageUser()
    {
        const name = 'Tài khoản'
        const url = `${ Path.Storage.url }/user`
        const icon = { default: StorageUserIcon, add: LocalHospital }
        const color = '#CEFF70'
        return new Path({ name, url, icon, color })
    }
    public static get StorageRole()
    {
        const name = 'Vai trò'
        const url = `${ Path.Storage.url }/role`
        const icon = { default: StorageRoleIcon, add: LocalHospital }
        const color = '#CEFF70'
        return new Path({ name, url, icon, color })
    }

    public static get System()
    {
        const name = 'Hệ thống'
        const url = '/system'
        const icon = { default: SystemIcon, add: LocalHospital }
        const color = '#7D8291'
        return new Path({ name, url, icon, color })
    }

    public static get Setting()
    {
        const name = 'Cài đặt'
        const url = '/setting'
        const icon = { default: SettingIcon, add: LocalHospital }
        const color = '#7D8291'
        return new Path({ name, url, icon, color })
    }

    public isEqual = (to: string) => this.url === to
}

export default Path