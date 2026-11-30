# Stage 1 – Problem Framing

## 1. Team Information

**Team Name:** Keyboard Warriors

**Team Members:**

- Aniket
- Kapil
- Vivek Reddy
- Tushar
- Sachin

## 2. Domain Understanding

Customer onboarding is the process through which an organisation converts a prospective customer into an active customer. It typically involves collecting personal information, submitting supporting documents, verifying information, assessing eligibility and activating services.

Traditional onboarding processes can involve repetitive manual operations, fragmented communication and lengthy verification procedures. These challenges can lead to customer dissatisfaction, operational overhead and onboarding delays.

## 3. Candidate Problems Identified

| Problem                                   | Customer Impact               | Business Impact                |
| ----------------------------------------- | ----------------------------- | ------------------------------ |
| Manual document verification              | Long waiting periods          | Increased operational workload |
| Inconsistent information across documents | Repeated document submissions | Verification errors            |
| Repetitive data entry                     | Frustration and abandonment   | Poor conversion rates          |
| Lack of onboarding status transparency    | Uncertainty and confusion     | Increased support requests     |
| Poor-quality document uploads             | Rejections and resubmissions  | Additional verification cycles |
| Fragmented onboarding processes           | Complicated customer journey  | Increased processing time      |

## 4. Selected Problem

### AI-Assisted Automated Document Verification and Inconsistency Detection

During customer onboarding, customers are required to submit identity documents, address proofs and other supporting documents. These documents are often manually reviewed to verify whether the information provided is complete, readable and consistent.

Manual verification is time-consuming, prone to human error and difficult to scale. Customers may experience repeated document submissions without receiving clear explanations about what went wrong.

The proposed solution aims to automate preliminary document verification using Optical Character Recognition (OCR), AI-assisted information extraction and rule-based cross-document validation.

## 5. Problem Statement

How might we reduce customer onboarding delays and repetitive manual verification by automatically extracting, validating and comparing information across customer-submitted documents while maintaining data security, transparency and human oversight?

## 6. Target Users

### Primary Users – Customers

- Individuals applying for new services.
- Customers submitting identity and supporting documents.
- Customers experiencing document rejection or onboarding delays.

### Secondary Users – Verification Officers

- Employees responsible for document verification.
- Operations teams managing onboarding applications.
- Reviewers responsible for resolving inconsistencies.

## 7. Evidence and Problem Observations

The following observations informed our initial problem selection:

- Manual document verification requires reviewers to inspect documents individually.
- Information such as names, addresses and dates of birth may differ across submitted documents.
- Blurred or incomplete documents can create additional verification cycles.
- Repetitive document submissions can negatively affect the customer experience.
- Manual verification workloads increase as application volumes increase.
- Customers benefit from specific, actionable explanations when submitted documents cannot be processed.

These observations are preliminary problem hypotheses based on common onboarding workflows. They have not yet been validated through primary customer interviews or organisation-specific operational data.

We intend to validate these hypotheses through synthetic onboarding scenarios, prototype testing and feedback from reviewers.

## 8. Proposed Solution

Build an AI-assisted document verification platform that allows customers to securely upload documents and receive preliminary verification feedback.

The platform will:

1. Collect customer information through an onboarding form.
2. Allow customers to upload supporting documents.
3. Securely store documents using AWS S3.
4. Extract relevant information using OCR.
5. Compare extracted information with customer-provided details.
6. Detect inconsistencies across multiple documents.
7. Identify missing information and potential document-quality issues.
8. Provide actionable feedback to customers.
9. Route uncertain cases to human verification officers.
10. Maintain a record of verification decisions and application status.

## 9. Why We Selected This Problem

| Selection Criterion   | Rationale                                                                       |
| --------------------- | ------------------------------------------------------------------------------- |
| Customer impact       | Reduces unnecessary waiting and repeated submissions                            |
| Business impact       | Reduces repetitive manual verification                                          |
| Technical feasibility | Can be demonstrated using existing OCR, AI and cloud technologies               |
| Innovation            | Combines document extraction, cross-document validation and actionable feedback |
| Demonstrability       | Supports clear end-to-end prototype scenarios                                   |
| Scalability           | Automated preliminary checks can handle increasing application volumes          |
| Measurability         | Verification accuracy, mismatch detection and processing time can be tested     |

This problem provides a balance between meaningful customer impact, technical feasibility and the limited development time available during the hackathon.

## 10. Assumptions

- Customers have access to a smartphone or computer.
- Customers can upload documents in supported image or PDF formats.
- Submitted documents contain machine-readable or visually extractable information.
- Minor spelling and formatting differences do not necessarily indicate invalid documents.
- OCR and AI models may occasionally produce incorrect results.
- Low-confidence and conflicting results require human review.
- AWS S3 and the selected OCR service are available during the demonstration.
- Synthetic documents will be used for development and testing.
- Government identity databases are not accessible within the prototype.
- Automated checks provide preliminary verification rather than official identity authentication.

## 11. Scope

### In Scope

- Customer onboarding form.
- Secure document upload.
- Cloud-based document storage.
- OCR-based information extraction.
- Document completeness checks.
- Cross-document consistency checks.
- Customer information validation.
- Verification feedback.
- Manual review dashboard.
- Application status tracking.

### Out of Scope

- Official government database integration.
- Legally binding KYC certification.
- Definitive detection of sophisticated document forgery.
- Production-grade biometric verification.
- Complete regulatory compliance certification.
- Fully autonomous customer rejection decisions.
- Integration with existing enterprise onboarding systems.

## 12. Parked Candidate Problems and Next Steps

| Parked Problem                          | Reason for Parking                                 | Potential Next Steps                                           |
| --------------------------------------- | -------------------------------------------------- | -------------------------------------------------------------- |
| Repetitive customer data entry          | Less suitable as the primary innovation            | Introduce OCR-based form autofill                              |
| Lack of application status transparency | Better suited as a supporting feature              | Add real-time status tracking and notifications                |
| Fragmented onboarding journey           | Requires broader enterprise integration            | Develop a unified onboarding workflow                          |
| Customer abandonment                    | Requires behavioural and historical data           | Analyse onboarding drop-off points                             |
| Advanced document fraud detection       | Requires specialised datasets and validated models | Investigate tampering detection and official verification APIs |
| Personalised onboarding assistance      | Could expand the prototype beyond available time   | Introduce an AI-powered onboarding assistant                   |

## 13. Success Metrics

The proposed solution will be evaluated using:

- OCR field extraction accuracy.
- Cross-document mismatch detection accuracy.
- Correct identification of missing information.
- Time required for preliminary verification.
- Number of cases correctly routed to manual review.
- Clarity of customer-facing verification feedback.
- Successful completion of secure document uploads.

Actual results will be recorded after prototype testing. No performance improvements are claimed before testing.

## 14. Initial Test Scenarios

| Scenario                                   | Expected Outcome                               |
| ------------------------------------------ | ---------------------------------------------- |
| All documents contain matching information | Preliminary checks passed                      |
| Different names across documents           | Mismatch flagged for review                    |
| Different dates of birth                   | Inconsistency detected                         |
| Blurred document                           | Customer prompted to upload a clearer document |
| Missing mandatory information              | Customer receives actionable feedback          |
| Minor spelling variation                   | Similarity evaluated or routed for review      |
| Low OCR confidence                         | Manual verification required                   |
| Unauthorised document access               | Access denied                                  |

## 15. Risks and Mitigation

| Risk                               | Mitigation                                                  |
| ---------------------------------- | ----------------------------------------------------------- |
| Sensitive information exposure     | Private cloud storage, access controls and encryption       |
| Incorrect OCR extraction           | Confidence thresholds and human review                      |
| Incorrect AI-generated conclusions | Deterministic validation rules and review mechanisms        |
| Unauthorised access                | Authentication and document ownership checks                |
| External service failure           | Error handling and clearly labelled simulated fallback      |
| False document acceptance          | Avoid claiming authenticity without authorised verification |

## 16. Problem Framing Decision

The team has selected AI-assisted automated document verification and inconsistency detection as the primary problem for the hackathon.

The next stage will focus on designing the system architecture, defining the customer journey, selecting technologies, identifying implementation responsibilities and developing the smallest credible end-to-end prototype.

The solution prioritises customer experience, operational efficiency, explainable verification and responsible use of artificial intelligence.

**Stage:** Stage 1 – Problem Framing

**Next Stage:** Solution Design and Architecture
