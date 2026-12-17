using JobTrack.Application.DTOs;
using JobTrack.Application.Services;
using JobTrack.Domain.Entities;
using Microsoft.AspNetCore.Mvc;

namespace JobTrack.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class JobsController : ControllerBase
{
    private readonly IJobService _jobService;

    public JobsController(IJobService jobService)
    {
        _jobService = jobService;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<Job>>> GetJobs()
    {
        var jobs = await _jobService.GetAllAsync();

        return Ok(jobs);
    }

    [HttpPost]
    public async Task<ActionResult<Job>> CreateJob(Job job)
    {
        var createdJob = await _jobService.CreateAsync(job);

        return Ok(createdJob);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteJob(Guid id)
    {
        await _jobService.DeleteJobAsync(id);

        return NoContent();
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateJob(Guid id, UpdateJobRequest request)
    {
        await _jobService.UpdateJobAsync(id, request);

        return NoContent();
    }

}