using JobTrack.Application.Interfaces;
using JobTrack.Domain.Entities;

namespace JobTrack.Application.Services;

public class JobService : IJobService
{
    private readonly IJobRepository _repository;

    public JobService(IJobRepository repository)
    {
        _repository = repository;
    }

    public async Task<IEnumerable<Job>> GetAllAsync()
    {
        return await _repository.GetAllAsync();
    }

    public async Task<Job> CreateAsync(Job job)
    {
        return await _repository.AddAsync(job);
    }

    public async Task DeleteJobAsync(Guid id)
{
    await _repository.DeleteJobAsync(id);
}
}