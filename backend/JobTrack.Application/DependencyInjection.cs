using JobTrack.Application.Services;
using Microsoft.Extensions.DependencyInjection;

namespace JobTrack.Application;

public static class DependencyInjection
{
    public static IServiceCollection AddApplication(
        this IServiceCollection services)
    {
        services.AddScoped<IJobService, JobService>();

        return services;
    }
}