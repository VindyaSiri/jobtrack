using JobTrack.Application.Interfaces;
using JobTrack.Infrastructure.Repositories;
using JobTrack.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;

namespace JobTrack.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(
        this IServiceCollection services)
    {
        services.AddDbContext<ApplicationDbContext>(options =>
            options.UseSqlite("Data Source=jobtrack.db"));

        services.AddScoped<IJobRepository, JobRepository>();

        return services;
    }
}