package routes

import (
	"mpl-team/controllers"
	"mpl-team/middleware"

	"github.com/gin-gonic/gin"
)

func SetupRoutes(
	router *gin.Engine,
	matchController *controllers.MatchController,
	gameController *controllers.GameController,
	heroDraftController *controllers.HeroDraftController,
	authController *controllers.AuthController,
	teamController *controllers.TeamController,
	eventController *controllers.EventController,
	regionController *controllers.RegionController,
	tournamentController *controllers.TournamentController,
	phaseController *controllers.PhaseController,
	heroStatisticController *controllers.HeroStatisticController,
	dashboardController *controllers.DashboardController,
	userController *controllers.UserController,
	teamFavouriteController *controllers.TeamFavouriteController,
	tournamentFavouriteController *controllers.TournamentFavouriteController,
) {

	auth := router.Group("/auth")
	{
		auth.POST("/register", authController.Register)
		auth.POST("/login", authController.Login)
	}

	api := router.Group("/api")
	api.Use(
		middleware.AuthMiddleware(),
	)
	api.GET("/profile", userController.GetProfile)
	api.PUT("/profile", userController.UpdateProfile)
	api.PUT("/profile/avatar", userController.UpdateAvatar)
	api.PUT("/profile/password", userController.UpdatePassword)

	api.POST("/teams/:teamId/favourites", teamFavouriteController.AddFavourite)
	api.DELETE("/teams/:teamId/favourites", teamFavouriteController.RemoveFavourite)
	api.GET("/teams/favourites", teamFavouriteController.GetFavourites)

	api.POST("/tournaments/:tournamentId/favourites", tournamentFavouriteController.AddFavourite)
	api.DELETE("/tournaments/:tournamentId/favourites", tournamentFavouriteController.RemoveFavourite)
	api.GET("/tournaments/favourites", tournamentFavouriteController.GetFavourites)

	admin := router.Group("/api/admin")
	admin.Use(
		middleware.AuthMiddleware(),
		middleware.AdminMiddleware(),
	)

	admin.POST("/teams", teamController.CreateTeam)
	admin.PUT("/teams/:id", teamController.UpdateTeam)
	admin.DELETE("/teams/:id", controllers.DeleteTeam)

	admin.POST("/tournaments", tournamentController.CreateTournament)
	admin.PUT("/tournaments/:id", tournamentController.UpdateTournament)
	admin.DELETE("/tournaments/:id", controllers.DeleteTournament)

	admin.POST("/phases", phaseController.CreatePhase)
	admin.PUT("/phases/:id", phaseController.UpdatePhase)
	admin.DELETE("/phases/:id", controllers.DeletePhase)

	admin.POST("/events", eventController.CreateEvent)
	admin.PUT("/events/:id", eventController.UpdateEvent)
	admin.DELETE("/events/:id", controllers.DeleteEvent)

	admin.POST("/matches", matchController.CreateMatch)
	admin.PUT("/matches/:id", matchController.UpdateMatch)
	admin.POST("/matches/:id/complete", matchController.CompleteMatch)
	admin.POST(
		"/matches/:id/update-standing",
		matchController.UpdateStandingFromCompletedMatch,
	)
	admin.DELETE("/matches/:id", controllers.DeleteMatch)

	admin.POST("/heroes", controllers.CreateHero)
	admin.PUT("/heroes/:id", controllers.UpdateHero)
	admin.DELETE("/heroes/:id", controllers.DeleteHero)

	admin.POST("/games", gameController.CreateGame)
	admin.PUT("/games/:id/first-pick", gameController.UpdateFirstPick)

	admin.POST("/standings", controllers.CreateStanding)

	admin.POST("/hero-drafts", heroDraftController.Create)
	admin.DELETE(
		"/hero-drafts/:id",
		heroDraftController.Delete,
	)

	admin.POST("/regions", regionController.CreateRegion)
	admin.PUT("/regions/:id", regionController.UpdateRegion)

	team := router.Group("/teams")
	{
		team.GET("", teamController.FindTeams)
		team.GET("/:id", teamController.FindTeamByID)

	}

	tournament := router.Group("/tournaments")
	{
		tournament.GET("", tournamentController.FindTournaments)
		tournament.GET("/:tournamentSlug/phases/:phaseSlug", tournamentController.FindPhaseWithMatches)
		tournament.GET("/slug/:slug", tournamentController.FindTournamentBySlug)
		tournament.GET("/db/:id", controllers.FindTournamentByID)
		tournament.GET("/calc/:slug/hero-statistics", heroStatisticController.CalculateBySlug)

	}

	phase := router.Group("/phases")
	{
		phase.GET("", phaseController.FindPhases)
		phase.GET("/:id", phaseController.FindPhaseByID)

	}

	event := router.Group("/events")
	{
		event.GET("", eventController.FindEvents)
		event.GET("/:id", eventController.FindEventByID)

	}

	match := router.Group("/matches")
	{
		match.GET("", matchController.FindMatches)
		match.GET("/:id", matchController.FindMatchByID)

	}

	hero := router.Group("/heroes")
	{
		hero.GET("", controllers.FindHeroes)
		hero.GET("/:id", controllers.FindHeroByID)

	}

	game := router.Group("/games")
	{
		game.GET("", controllers.FindGames)

		game.GET("/:id", gameController.FindByID)

	}

	standing := router.Group("/standings")
	{
		standing.GET("", controllers.FindStandings)

	}

	heroDraft := router.Group("/hero-drafts")
	{

		heroDraft.GET(
			"/games/:gameID",
			heroDraftController.FindByGameID,
		)

	}

	region := router.Group("/regions")
	{
		region.GET("", regionController.FindRegions)
		region.GET("/:id", regionController.FindRegionByID)

	}

	dashboard := router.Group("/dashboard")
	{
		dashboard.GET("/statistics", dashboardController.GetStatistics)
	}
}
