import {
    DeveloperBoard as DashBoardIcon,
    Storage as StorageIcon,
    Notifications as NotificationIcon,
    Inbox as MessageIcon,
    Settings as SettingIcon,
    LocalHospital,
    LocalHospitalTwoTone,
    QuestionMark,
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
    private readonly pColor: string

    public color()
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

    public static get Notification()
    {
        const name = 'Thông báo'
        const url = '/notification'
        const icon = { default: NotificationIcon, add: LocalHospitalTwoTone }
        const color = '#9B70FF'
        return new Path({ name, url, icon, color })
    }

    public static get Message()
    {
        const name = 'Hộp thư'
        const url = '/message'
        const icon = { default: MessageIcon, add: LocalHospitalTwoTone }
        const color = '#9B70FF'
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