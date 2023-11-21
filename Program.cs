
using a1_recommendation_system.Services;
using a1_recommendation_system.Utilities;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddRazorPages();
builder.Services.AddServerSideBlazor();
builder.Services.AddTransient<HttpClient>();
builder.Services.AddTransient<IMovieService, MovieService>();
builder.Services.AddTransient<IRatingService, RatingService>();
builder.Services.AddTransient<IUserService, UserService>();
builder.Services.AddTransient<RecommendationCalculator>();
builder.Services.AddTransient<IRecommendationCalculatorFactory, RecommendationCalculatorFactory>();


var app = builder.Build();

// Configure the HTTP request pipeline.
if (!app.Environment.IsDevelopment())
{
    app.UseHttpsRedirection();

    app.UseExceptionHandler("/Error");
    // The default HSTS value is 30 days. You may want to change this for production scenarios, see https://aka.ms/aspnetcore-hsts.
    app.UseHsts();
}

app.UseHttpsRedirection();

app.UseStaticFiles();

app.UseRouting();

app.MapBlazorHub();
app.MapFallbackToPage("/_Host");

app.Run();
