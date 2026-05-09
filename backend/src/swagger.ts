export const swaggerSpec = {
  openapi: "3.0.3",
  info: {
    title: "Loyalty Demo API",
    version: "0.1.0",
    description: "API para gestionar comercios, clientes, recompensas, visitas y canjes."
  },
  servers: [
    {
      url: "http://localhost:4000",
      description: "Servidor local"
    }
  ],
  tags: [
    { name: "Health" },
    { name: "Commerces" },
    { name: "Clients" },
    { name: "Rewards" },
    { name: "Visits" },
    { name: "Redemptions" },
    { name: "Alerts" },
    { name: "Dashboard" }
  ],
  paths: {
    "/health": {
      get: {
        tags: ["Health"],
        summary: "Verifica el estado del servicio",
        responses: {
          "200": {
            description: "Servicio disponible",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    ok: { type: "boolean", example: true },
                    service: { type: "string", example: "loyalty-demo-backend" }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/commerces": {
      get: {
        tags: ["Commerces"],
        summary: "Lista comercios",
        responses: {
          "200": {
            description: "Listado de comercios",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: { $ref: "#/components/schemas/Commerce" }
                }
              }
            }
          }
        }
      },
      post: {
        tags: ["Commerces"],
        summary: "Crea un comercio",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/CreateCommerceInput" }
            }
          }
        },
        responses: {
          "201": {
            description: "Comercio creado",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Commerce" }
              }
            }
          },
          "400": { $ref: "#/components/responses/ValidationError" }
        }
      }
    },
    "/commerces/{id}": {
      get: {
        tags: ["Commerces"],
        summary: "Obtiene un comercio por ID",
        parameters: [{ $ref: "#/components/parameters/id" }],
        responses: {
          "200": {
            description: "Comercio encontrado",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Commerce" }
              }
            }
          },
          "404": { $ref: "#/components/responses/NotFound" }
        }
      }
    },
    "/commerces/{commerceId}/clients": {
      get: {
        tags: ["Clients"],
        summary: "Lista clientes de un comercio",
        parameters: [{ $ref: "#/components/parameters/commerceId" }],
        responses: {
          "200": {
            description: "Listado de clientes",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: { $ref: "#/components/schemas/Client" }
                }
              }
            }
          }
        }
      },
      post: {
        tags: ["Clients"],
        summary: "Crea un cliente para un comercio",
        parameters: [{ $ref: "#/components/parameters/commerceId" }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/CreateClientInput" }
            }
          }
        },
        responses: {
          "201": {
            description: "Cliente creado",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Client" }
              }
            }
          },
          "400": { $ref: "#/components/responses/ValidationError" },
          "404": { $ref: "#/components/responses/NotFound" }
        }
      }
    },
    "/clients/{id}": {
      get: {
        tags: ["Clients"],
        summary: "Obtiene un cliente por ID",
        parameters: [{ $ref: "#/components/parameters/id" }],
        responses: {
          "200": {
            description: "Cliente encontrado con sus ultimas visitas y canjes",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ClientDetail" }
              }
            }
          },
          "404": { $ref: "#/components/responses/NotFound" }
        }
      }
    },
    "/commerces/{commerceId}/rewards": {
      get: {
        tags: ["Rewards"],
        summary: "Lista recompensas de un comercio",
        parameters: [{ $ref: "#/components/parameters/commerceId" }],
        responses: {
          "200": {
            description: "Listado de recompensas",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: { $ref: "#/components/schemas/Reward" }
                }
              }
            }
          }
        }
      },
      post: {
        tags: ["Rewards"],
        summary: "Crea una recompensa para un comercio",
        parameters: [{ $ref: "#/components/parameters/commerceId" }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/CreateRewardInput" }
            }
          }
        },
        responses: {
          "201": {
            description: "Recompensa creada",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Reward" }
              }
            }
          },
          "400": { $ref: "#/components/responses/ValidationError" },
          "404": { $ref: "#/components/responses/NotFound" }
        }
      }
    },
    "/clients/{clientId}/visits": {
      post: {
        tags: ["Visits"],
        summary: "Registra una visita de cliente",
        parameters: [{ $ref: "#/components/parameters/clientId" }],
        requestBody: {
          required: false,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/RegisterVisitInput" }
            }
          }
        },
        responses: {
          "201": {
            description: "Visita registrada y puntos actualizados",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/RegisterVisitResult" }
              }
            }
          },
          "400": { $ref: "#/components/responses/ValidationError" },
          "404": { $ref: "#/components/responses/NotFound" }
        }
      }
    },
    "/clients/{clientId}/redeem/{rewardId}": {
      post: {
        tags: ["Redemptions"],
        summary: "Canjea una recompensa para un cliente",
        parameters: [
          { $ref: "#/components/parameters/clientId" },
          { $ref: "#/components/parameters/rewardId" }
        ],
        responses: {
          "201": {
            description: "Recompensa canjeada y puntos descontados",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/RedeemRewardResult" }
              }
            }
          },
          "400": { $ref: "#/components/responses/BadRequest" },
          "404": { $ref: "#/components/responses/NotFound" }
        }
      }
    },
    "/commerces/{commerceId}/alerts/inactive-clients": {
      get: {
        tags: ["Alerts"],
        summary: "Lista alertas de clientes inactivos",
        parameters: [
          { $ref: "#/components/parameters/commerceId" },
          {
            name: "days",
            in: "query",
            required: false,
            schema: { type: "integer", minimum: 1, default: 30 },
            description: "Dias sin visitas para considerar un cliente inactivo"
          }
        ],
        responses: {
          "200": {
            description: "Alertas de clientes inactivos",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/InactiveClientAlerts" }
              }
            }
          },
          "400": { $ref: "#/components/responses/ValidationError" }
        }
      }
    },
    "/commerces/{commerceId}/dashboard": {
      get: {
        tags: ["Dashboard"],
        summary: "Obtiene metricas del comercio",
        parameters: [{ $ref: "#/components/parameters/commerceId" }],
        responses: {
          "200": {
            description: "Resumen del comercio",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Dashboard" }
              }
            }
          },
          "404": { $ref: "#/components/responses/NotFound" }
        }
      }
    }
  },
  components: {
    parameters: {
      id: {
        name: "id",
        in: "path",
        required: true,
        schema: { type: "string" }
      },
      commerceId: {
        name: "commerceId",
        in: "path",
        required: true,
        schema: { type: "string" }
      },
      clientId: {
        name: "clientId",
        in: "path",
        required: true,
        schema: { type: "string" }
      },
      rewardId: {
        name: "rewardId",
        in: "path",
        required: true,
        schema: { type: "string" }
      }
    },
    responses: {
      BadRequest: {
        description: "Solicitud invalida",
        content: {
          "application/json": {
            schema: { $ref: "#/components/schemas/Error" }
          }
        }
      },
      NotFound: {
        description: "Recurso no encontrado",
        content: {
          "application/json": {
            schema: { $ref: "#/components/schemas/Error" }
          }
        }
      },
      ValidationError: {
        description: "Error de validacion",
        content: {
          "application/json": {
            schema: { $ref: "#/components/schemas/ValidationError" }
          }
        }
      }
    },
    schemas: {
      Commerce: {
        type: "object",
        properties: {
          id: { type: "string", example: "cm123" },
          name: { type: "string", example: "Cafe Central" },
          category: { type: "string", example: "Cafe" },
          description: { type: "string", example: "Cafe de especialidad" },
          logoUrl: { type: "string", nullable: true, example: "https://example.com/logo.png" },
          primaryColor: { type: "string", nullable: true, example: "#FFAA00" },
          createdAt: { type: "string", format: "date-time" }
        }
      },
      CreateCommerceInput: {
        type: "object",
        required: ["name", "category", "description"],
        properties: {
          name: { type: "string", minLength: 2 },
          category: { type: "string", minLength: 2 },
          description: { type: "string", minLength: 5 },
          logoUrl: { type: "string", format: "uri" },
          primaryColor: { type: "string", pattern: "^#[0-9A-Fa-f]{6}$", example: "#FFAA00" }
        }
      },
      Client: {
        type: "object",
        properties: {
          id: { type: "string", example: "cl123" },
          commerceId: { type: "string", example: "cm123" },
          fullName: { type: "string", example: "Ana Perez" },
          phone: { type: "string", example: "+573001112233" },
          email: { type: "string", nullable: true, example: "ana@example.com" },
          points: { type: "integer", example: 120 },
          visitsCount: { type: "integer", example: 4 },
          lastVisitAt: { type: "string", format: "date-time", nullable: true },
          createdAt: { type: "string", format: "date-time" }
        }
      },
      ClientDetail: {
        allOf: [
          { $ref: "#/components/schemas/Client" },
          {
            type: "object",
            properties: {
              visits: {
                type: "array",
                items: { $ref: "#/components/schemas/Visit" }
              },
              redemptions: {
                type: "array",
                items: { $ref: "#/components/schemas/RedemptionWithReward" }
              }
            }
          }
        ]
      },
      CreateClientInput: {
        type: "object",
        required: ["fullName", "phone"],
        properties: {
          fullName: { type: "string", minLength: 2 },
          phone: { type: "string", minLength: 5 },
          email: { type: "string", format: "email" },
          points: { type: "integer", minimum: 0, default: 0 },
          visitsCount: { type: "integer", minimum: 0, default: 0 }
        }
      },
      Reward: {
        type: "object",
        properties: {
          id: { type: "string", example: "rw123" },
          commerceId: { type: "string", example: "cm123" },
          title: { type: "string", example: "Cafe gratis" },
          description: { type: "string", example: "Canjea un cafe americano" },
          requiredPoints: { type: "integer", example: 100 },
          isActive: { type: "boolean", example: true },
          createdAt: { type: "string", format: "date-time" }
        }
      },
      CreateRewardInput: {
        type: "object",
        required: ["title", "description", "requiredPoints"],
        properties: {
          title: { type: "string", minLength: 3 },
          description: { type: "string", minLength: 5 },
          requiredPoints: { type: "integer", minimum: 1 },
          isActive: { type: "boolean", default: true }
        }
      },
      Visit: {
        type: "object",
        properties: {
          id: { type: "string", example: "vs123" },
          clientId: { type: "string", example: "cl123" },
          commerceId: { type: "string", example: "cm123" },
          amount: { type: "number", nullable: true, example: 25.5 },
          pointsEarned: { type: "integer", example: 10 },
          createdAt: { type: "string", format: "date-time" }
        }
      },
      RegisterVisitInput: {
        type: "object",
        properties: {
          amount: { type: "number", minimum: 0, example: 25.5 },
          pointsEarned: { type: "integer", minimum: 1, default: 10 }
        }
      },
      RegisterVisitResult: {
        type: "object",
        properties: {
          visit: { $ref: "#/components/schemas/Visit" },
          client: { $ref: "#/components/schemas/Client" }
        }
      },
      Redemption: {
        type: "object",
        properties: {
          id: { type: "string", example: "rd123" },
          clientId: { type: "string", example: "cl123" },
          rewardId: { type: "string", example: "rw123" },
          commerceId: { type: "string", example: "cm123" },
          pointsUsed: { type: "integer", example: 100 },
          createdAt: { type: "string", format: "date-time" }
        }
      },
      RedemptionWithReward: {
        allOf: [
          { $ref: "#/components/schemas/Redemption" },
          {
            type: "object",
            properties: {
              reward: { $ref: "#/components/schemas/Reward" }
            }
          }
        ]
      },
      RedeemRewardResult: {
        type: "object",
        properties: {
          redemption: { $ref: "#/components/schemas/Redemption" },
          client: { $ref: "#/components/schemas/Client" },
          reward: { $ref: "#/components/schemas/Reward" }
        }
      },
      InactiveClientAlerts: {
        type: "object",
        properties: {
          days: { type: "integer", example: 30 },
          alerts: {
            type: "array",
            items: {
              type: "object",
              properties: {
                client: { $ref: "#/components/schemas/Client" },
                daysSinceLastVisit: { type: "integer", nullable: true, example: 45 },
                message: { type: "string" }
              }
            }
          }
        }
      },
      Dashboard: {
        type: "object",
        properties: {
          commerce: { $ref: "#/components/schemas/Commerce" },
          totalClients: { type: "integer", example: 12 },
          totalVisits: { type: "integer", example: 48 },
          inactiveClients: { type: "integer", example: 3 },
          activeRewards: { type: "integer", example: 5 }
        }
      },
      Error: {
        type: "object",
        properties: {
          message: { type: "string", example: "Resource not found" }
        }
      },
      ValidationError: {
        type: "object",
        properties: {
          message: { type: "string", example: "Validation error" },
          issues: { type: "object" }
        }
      }
    }
  }
} as const;
