/// <reference path="./.sst/platform/config.d.ts" />


export default $config({
  app(input) {
    return {
      name: "digital-twin-infra",
      removal: input?.stage === "production" ? "retain" : "remove",
      home: "aws",
      providers: {
        gcp: "7.30.0",
      },
    };
  },
  async run() {
    const gcp = await import("@pulumi/gcp");

    // 1. (Đã loại bỏ Artifact Registry dư thừa vì kho chứa đã được tạo sẵn trên Google Cloud)

    // 2. Khởi tạo Cloud Run Service
    // Lưu ý: CI/CD sẽ build Docker và đẩy lên repo trên trước, 
    // sau đó Pulumi (SST) sẽ tạo service trỏ tới Image đó.
    const service = new gcp.cloudrunv2.Service("digital-twin-service", {
      location: "asia-southeast1",
      name: "digital-twin-backend-sst",
      project: "dtforsurfacewaterenvironmental",
      template: {
        containers: [{
          // Tạm thời trỏ về image mới nhất mà chúng ta vừa đẩy lên thành công ở bước trước
          image: "asia-southeast1-docker.pkg.dev/dtforsurfacewaterenvironmental/cloud-run-source-deploy/digital-twin-backend:latest",
          ports: [{
            containerPort: 8080,
          }],
          resources: {
            limits: {
              cpu: "1000m",
              memory: "512Mi",
            },
          },
        }],
        scaling: {
          minInstanceCount: 1, // Enterprise: No cold starts
          maxInstanceCount: 3,
        }
      },
    });

    // 3. Mở quyền truy cập Public (Không cần xác thực) cho Cloud Run
    new gcp.cloudrunv2.ServiceIamPolicy("public-access", {
      location: service.location,
      project: service.project,
      name: service.name,
      policyData: JSON.stringify({
        bindings: [{
          role: "roles/run.invoker",
          members: ["allUsers"],
        }],
      }),
    });

    return {
      serviceUrl: service.uri,
    };
  },
});
