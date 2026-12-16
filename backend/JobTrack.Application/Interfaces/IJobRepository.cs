using JobTrack.Domain.Entities;

namespace JobTrack.Application.Interfaces;

public interface IJobRepository
{
    Task<Job> AddAsync(Job job);

    Task<IEnumerable<Job>> GetAllAsync();

    Task DeleteJobAsync(Guid id);
}