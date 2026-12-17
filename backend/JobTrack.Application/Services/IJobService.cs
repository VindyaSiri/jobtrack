using JobTrack.Application.DTOs;
using JobTrack.Domain.Entities;

namespace JobTrack.Application.Services;

public interface IJobService
{
    Task<IEnumerable<Job>> GetAllAsync();

    Task<Job> CreateAsync(Job job);

    Task DeleteJobAsync(Guid id);

    Task UpdateJobAsync(Guid id, UpdateJobRequest request);
}