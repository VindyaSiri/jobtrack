using JobTrack.Domain.Entities;

namespace JobTrack.Application.Interfaces;

public interface IJobRepository
{
    Task<Job?> GetByIdAsync(Guid id);

    Task<IEnumerable<Job>> GetAllAsync();

    Task<Job> AddAsync(Job job);

    Task DeleteJobAsync(Guid id);

    Task UpdateJobAsync(Job job);
}