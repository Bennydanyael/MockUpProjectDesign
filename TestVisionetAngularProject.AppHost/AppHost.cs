var builder = DistributedApplication.CreateBuilder(args);

builder.AddProject<Projects.TestVisionetAngularProject_Server>("testvisionetangularproject-server");

builder.Build().Run();
