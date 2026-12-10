namespace JobTrack.Domain.Entities;

public class Job
{
    public Guid Id { get; set; }

    public string Title { get; set; } = string.Empty;

    public string Company { get; set; } = string.Empty;

    public string Status { get; set; } = string.Empty;

    public DateTime? DateApplied { get; set; }

    public string? Notes { get; set; }

    public string? CvLink { get; set; }

    public string? JobAdLink { get; set; }
}