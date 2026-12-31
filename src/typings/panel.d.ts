declare namespace Panel {

    interface Info extends ItemInfo {

    }

    interface ItemInfo extends Common.InfoBase {
        icon: ItemIcon |null
        title: string
        url: string
        sort?: number
        pinned?: boolean
        monitorTarget?: string
        lanUrl?: string
        description?: string
        openMethod: number
        itemIconGroupId ?:number
    }

    type GroupType = 'local' | 'website' | 'webpage'

    interface ItemIconGroup extends Common.InfoBase {
        icon?: string
        title?: string
        sort?:number
        groupType?: GroupType
    }

    interface ItemIcon {
        itemType: number
        src ?: string
        text ?: string
        // bgColor ?: string
        backgroundColor ?: string
    }

    interface State {
        rightSiderCollapsed: boolean
        leftSiderCollapsed: boolean
        networkMode:PanelStateNetworkModeEnum | null
        panelConfig:panelConfig
    }

    type GlassPreset = 'crystal' | 'frosted' | 'obsidian'
    type WebpageLayout = 'single' | 'double'
    type IconShape = 'squircle' | 'crystal' | 'circle'
    type GroupViewStyle = 'icon' | 'capsule'

    interface LocalOpsMetric {
        kind: 'docker' | 'tcp'
        containerName?: string
        image?: string
        state: 'running' | 'stopped' | 'restarting' | 'missing' | 'online' | 'offline'
        statusText?: string
        online: boolean
        cpuPercent?: number
        cpuText?: string
        cpuLevel?: 'ok' | 'warn' | 'hot'
        memBytes?: number
        memLimitBytes?: number
        memPercent?: number
        memText?: string
        memDetail?: string
        memLevel?: 'ok' | 'warn' | 'hot'
        netRxBps?: number
        netTxBps?: number
        netText?: string
        latencyMs?: number
        latencyText?: string
        target?: string
        matchedBy?: 'manual' | 'port' | 'name' | 'tcp'
    }

    interface LocalOpsMetricsResponse {
        metrics: Record<string, LocalOpsMetric>
        dockerAvailable: boolean
        warmingUp: boolean
        refreshSeconds: number
        updatedAt: number
    }

    interface DockerContainerOption {
        name: string
        state: string
        status: string
        image: string
        networkMode: string
        ports: number[]
    }

    interface DockerContainersResponse {
        dockerAvailable: boolean
        list: DockerContainerOption[]
    }

    interface panelConfig{
        backgroundImageSrc?:string
        backgroundBlur?:number
        backgroundMaskNumber?:number
        iconStyle?:PanelPanelConfigStyleEnum
        iconShape?: IconShape
        iconTextColor?:string
        iconTextInfoHideDescription?:boolean
        iconTextIconHideTitle?:boolean
        logoText?:string
        logoImageSrc?:string
        topHeaderShow?:boolean
        clockShowSecond?:boolean
        clockColor?:string
        searchBoxShow?:boolean
        searchBoxSearchIcon?:boolean
        marginTop?:number
        marginBottom?:number
        maxWidth?:number | string
        maxWidthUnit:string
        marginX?:number
        paddingTop?:number
        paddingBottom?:number
        footerHtml?:string
        netModeChangeButtonShow?:boolean
        floatingToolsPosition?: 'right-top' | 'right-middle' | 'right-bottom'
        leftCatalogShow?: boolean
        rightScrollBarShow?: boolean

        // Liquid glass visual config
        glassPreset?: GlassPreset
        glassOpacity?: number
        glassBlur?: number
        groupTrayShow?: boolean
        webpageLayout?: WebpageLayout
        localOpsMonitorShow?: boolean

        // Flowing overview & smart group folding
        groupViewStyles?: Record<string, GroupViewStyle>
        collapseSecondaryGroups?: boolean
        primaryGroupNames?: string[]
        groupPreviewLimit?: number

        // Spacing (px)
        searchToBelowGapPx?: number
        tabsToFirstGroupGapPx?: number
        groupToGroupGapPx?: number
        webpageListGapPx?: number
    }

    interface userConfig{
        panel:panelConfig
        searchEngine?:any
    }

    interface ItemIconSortRequest{
        sortItems:Common.SortItemRequest[]
        itemIconGroupId:number
    }
}
