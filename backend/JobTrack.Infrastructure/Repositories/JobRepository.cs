using JobTrack.Application.Interfaces;
using JobTrack.Domain.Entities;
using JobTrack.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace JobTrack.Infrastructure.Repositories;

public class JobRepository : IJobRepository
{
    private readonly ApplicationDbContext _context;

    public JobRepository(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<Job?> GetByIdAsync(Guid id)
    {
        return await _context.Jobs
            .FirstOrDefaultAsync(job => job.Id == id);
    }

    public async Task<Job> AddAsync(Job job)
    {
        _context.Jobs.Add(job);

        await _context.SaveChangesAsync();

        return job;
    }

    public async Task<IEnumerable<Job>> GetAllAsync()
    {
        return await _context.Jobs.ToListAsync();
    }

    public async Task DeleteJobAsync(Guid id)
    {
        var job = await _context.Jobs.FindAsync(id);

        if (job is null)
        {
            return;
        }

        _context.Jobs.Remove(job);

        await _context.SaveChangesAsync();
    }

    public async Task UpdateJobAsync(Job job)
    {
        _context.Jobs.Update(job);
        await _context.SaveChangesAsync();
    }
}