package panel

import (
	"sun-panel/api/api_v1"
	"sun-panel/api/api_v1/middleware"

	"github.com/gin-gonic/gin"
)

func InitLocalOps(router *gin.RouterGroup) {
	localOps := api_v1.ApiGroupApp.ApiPanel.LocalOps

	// 公开模式与常规已登录态共用（遵循与 getListByGroupId 相同的访问边界）
	rPublic := router.Group("", middleware.PublicModeInterceptor)
	{
		rPublic.POST("/panel/localOps/metrics", localOps.GetMetrics)
	}

	// 容器清单仅在编辑条目时供已登录管理员选择
	rAuth := router.Group("", middleware.LoginInterceptor)
	{
		rAuth.GET("/panel/localOps/containers", localOps.GetContainers)
	}
}
