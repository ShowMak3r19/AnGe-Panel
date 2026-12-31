declare namespace Panel {

    interface Info extends ItemInfo {

    }

    interface ItemInfo extends Common.InfoBase {
        icon: ItemIcon |null
        title: string
        url: string
        sort?: number
        pinned?: boolean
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
