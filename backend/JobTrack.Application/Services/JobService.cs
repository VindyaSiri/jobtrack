using JobTrack.Application.DTOs;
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

    public async Task UpdateJobAsync(Guid id, UpdateJobRequest request)
    {
        var job = await _repository.GetByIdAsync(id);

        if (job == null)
        {
            throw new Exception("Job not found");
        }

        job.Title = request.Title;
        job.Company = request.Company;
        job.Status = request.Status;
        job.DateApplied = request.DateApplied;
        job.Notes = request.Notes;
        job.CvLink = request.CvLink;
        job.JobAdLink = request.JobAdLink;

        await _repository.UpdateJobAsync(job);
    }
}