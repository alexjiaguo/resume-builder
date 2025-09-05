export interface N8nWorkflowData {
  jobDescription: string;
  experience: string;
  generatedResume: string;
  generatedCoverLetter: string;
}

export const generateN8nWorkflow = (data: N8nWorkflowData) => {
  return {
    name: "Resume Builder Workflow",
    nodes: [
      {
        parameters: {
          httpMethod: "POST",
          path: "resume-generator",
          responseMode: "responseNode",
          options: {}
        },
        id: "webhook-trigger",
        name: "Webhook Trigger",
        type: "n8n-nodes-base.webhook",
        typeVersion: 1,
        position: [240, 300],
        webhookId: "resume-builder-webhook"
      },
      {
        parameters: {
          values: {
            string: [
              {
                name: "jobDescription",
                value: "={{ $json.body.jobDescription }}"
              },
              {
                name: "experience",
                value: "={{ $json.body.experience }}"
              }
            ]
          },
          options: {}
        },
        id: "extract-inputs",
        name: "Extract Inputs",
        type: "n8n-nodes-base.set",
        typeVersion: 1,
        position: [460, 300]
      },
      {
        parameters: {
          url: "https://api.openai.com/v1/chat/completions",
          authentication: "predefinedCredentialType",
          nodeCredentialType: "openAiApi",
          sendHeaders: true,
          headerParameters: {
            parameters: [
              {
                name: "Content-Type",
                value: "application/json"
              }
            ]
          },
          sendBody: true,
          bodyParameters: {
            parameters: [
              {
                name: "model",
                value: "gpt-4"
              },
              {
                name: "messages",
                value: "=[{\"role\": \"system\", \"content\": \"You are a professional resume writer and career coach. Generate tailored resumes and cover letters based on job descriptions and candidate experience.\"}, {\"role\": \"user\", \"content\": \"Job Description: {{ $('extract-inputs').item.json.jobDescription }}\\n\\nCandidate Experience: {{ $('extract-inputs').item.json.experience }}\\n\\nPlease generate:\\n1. A tailored resume highlighting relevant skills and experience\\n2. A personalized cover letter\\n\\nFormat the response as JSON with 'resume' and 'coverLetter' fields.\"}]"
              },
              {
                name: "temperature",
                value: "0.7"
              },
              {
                name: "max_tokens",
                value: "4000"
              }
            ]
          },
          options: {}
        },
        id: "generate-documents",
        name: "Generate Documents",
        type: "n8n-nodes-base.httpRequest",
        typeVersion: 4.1,
        position: [680, 300]
      },
      {
        parameters: {
          conditions: {
            options: {
              caseSensitive: true,
              leftValue: "",
              typeValidation: "strict"
            },
            conditions: [
              {
                id: "condition-1",
                leftValue: "={{ $json.choices[0].message.content }}",
                rightValue: "",
                operator: {
                  type: "string",
                  operation: "isNotEmpty"
                }
              }
            ],
            combinator: "and"
          },
          options: {}
        },
        id: "check-response",
        name: "Check Response",
        type: "n8n-nodes-base.if",
        typeVersion: 2,
        position: [900, 300]
      },
      {
        parameters: {
          values: {
            string: [
              {
                name: "resume",
                value: "={{ JSON.parse($json.choices[0].message.content).resume }}"
              },
              {
                name: "coverLetter",
                value: "={{ JSON.parse($json.choices[0].message.content).coverLetter }}"
              },
              {
                name: "status",
                value: "success"
              }
            ]
          },
          options: {}
        },
        id: "format-success",
        name: "Format Success Response",
        type: "n8n-nodes-base.set",
        typeVersion: 1,
        position: [1120, 200]
      },
      {
        parameters: {
          values: {
            string: [
              {
                name: "error",
                value: "Failed to generate documents"
              },
              {
                name: "status",
                value: "error"
              }
            ]
          },
          options: {}
        },
        id: "format-error",
        name: "Format Error Response",
        type: "n8n-nodes-base.set",
        typeVersion: 1,
        position: [1120, 400]
      },
      {
        parameters: {
          respondWith: "json",
          responseBody: "={{ $json }}",
          options: {}
        },
        id: "webhook-response",
        name: "Webhook Response",
        type: "n8n-nodes-base.respondToWebhook",
        typeVersion: 1,
        position: [1340, 300]
      }
    ],
    connections: {
      "webhook-trigger": {
        main: [
          [
            {
              node: "extract-inputs",
              type: "main",
              index: 0
            }
          ]
        ]
      },
      "extract-inputs": {
        main: [
          [
            {
              node: "generate-documents",
              type: "main",
              index: 0
            }
          ]
        ]
      },
      "generate-documents": {
        main: [
          [
            {
              node: "check-response",
              type: "main",
              index: 0
            }
          ]
        ]
      },
      "check-response": {
        main: [
          [
            {
              node: "format-success",
              type: "main",
              index: 0
            }
          ],
          [
            {
              node: "format-error",
              type: "main",
              index: 0
            }
          ]
        ]
      },
      "format-success": {
        main: [
          [
            {
              node: "webhook-response",
              type: "main",
              index: 0
            }
          ]
        ]
      },
      "format-error": {
        main: [
          [
            {
              node: "webhook-response",
              type: "main",
              index: 0
            }
          ]
        ]
      }
    },
    active: false,
    settings: {
      executionOrder: "v1"
    },
    versionId: "1",
    meta: {
      templateCredsSetupCompleted: true
    },
    id: "resume-builder-workflow",
    tags: [
      {
        created_at: "2024-01-01T00:00:00.000Z",
        updated_at: "2024-01-01T00:00:00.000Z",
        id: "resume-builder",
        name: "Resume Builder"
      }
    ]
  };
};
