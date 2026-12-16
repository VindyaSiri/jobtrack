using JobTrack.Domain.Entities;

namespace JobTrack.Application.Services;

public interface IJobService
{
    Task<IEnumerable<Job>> GetAllAsync();

    Task<Job> CreateAsync(Job job);

    Task DeleteJobAsync(Guid id);
}