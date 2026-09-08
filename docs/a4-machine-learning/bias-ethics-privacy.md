---
outline: [2, 2]
---

# Bias, Ethics and Privacy

## Page map

- [Lesson goals](#_1-lesson-goals)
- [Syllabus mapping](#_2-syllabus-mapping)
- [Core checklist](#core-checklist)
- [Key terms and detailed lesson](#_3-key-terms)

---

## 1. Lesson Goals

By the end of this lesson, students should be able to:

- explain what bias means in machine learning
- distinguish data bias, algorithm/model bias, and human/social bias
- explain how biased training data can lead to unfair predictions
- identify examples of bias in real-world machine learning systems
- explain ethical concerns linked to machine learning
- discuss fairness, accountability, transparency, explainability, and human oversight
- explain privacy risks when collecting and using data for machine learning
- explain data minimization, consent, anonymization, pseudonymization, retention, and access control
- explain why sensitive data needs stronger protection
- identify risks of using proxy variables
- explain why high-stakes ML decisions need careful review
- recommend ways to reduce bias, ethical risk, and privacy risk
- answer exam-style questions about bias, ethics, and privacy in ML

---

## 2. Syllabus Mapping

| Item | Detail |
|---|---|
| Unit | A4 Machine Learning |
| Label | SL Core |
| Main skill | Understanding social, ethical, and privacy risks of machine learning systems |
| Connected topics | ML fundamentals, data/features/labels, supervised learning, model evaluation, overfitting/underfitting, databases/security/privacy |
| Practical focus | Explaining risks and recommending suitable controls in realistic scenarios |
| Exam relevance | Bias, unfair outcomes, privacy principles, explainability, human oversight, ethical decision-making |

::: tip Learning Focus
Machine learning systems are not neutral just because they use data. If the data, features, labels, design, or use context is biased, the model may produce unfair or harmful outcomes.
:::

---

## Start here: risk, impact, safeguard

[Detailed explanations](#detailed-explanations-and-worked-examples) · [Find the syllabus skill](../course-overview/syllabus-checklist)

Machine learning systems can create ethical risks if data, design, or use is unfair or unsafe.

A strong answer should identify the risk, explain the impact on people, and suggest a suitable safeguard.

Avoid vague answers such as "AI is biased" or "privacy is important". Link each ethical issue to the given scenario and explain how it could affect real users or groups.

---

## Risk-response table

| Issue | What can go wrong | Possible safeguard |
|---|---|---|
| Bias | predictions may unfairly favour or disadvantage a group | use representative data and test for bias |
| Privacy | personal data may be collected or shared without proper control | anonymise data and limit access |
| Lack of transparency | users may not understand how a decision was made | provide explanations or clear decision criteria |
| Over-reliance | humans may trust the model even when it is wrong | keep human review for important decisions |
| Poor data quality | inaccurate data can lead to poor predictions | clean, validate, and monitor the data |

---

## Core checklist

By the end of this page, you should be able to:

- explain what bias means in machine learning
- explain how biased training data can affect predictions
- explain why privacy matters when personal data is used
- describe why transparency and explainability are important
- explain why human oversight may be needed
- identify ethical risks in a scenario
- suggest suitable safeguards for bias, privacy, or misuse
- link ethical concerns to real impact on users or groups

---

## Scenario answer pattern

When you meet an ML ethics, bias, or privacy question, use this order:

1. Identify the ML system and its purpose.
2. Identify the ethical issue or risk.
3. Explain who may be affected.
4. Explain the possible impact.
5. Suggest a suitable safeguard or policy.
6. Explain how the safeguard reduces the risk.
7. Mention human oversight if the decision is high-risk.

---

## Human oversight pattern

Human oversight means a person checks, reviews, or can override an automated decision.

It is especially important in high-risk areas such as healthcare, education, employment, finance, and policing.

Human oversight does not mean ignoring the model. It means using the model as support, not as the only decision-maker.

Example: a hospital model may suggest a diagnosis, but a doctor should review the result before treatment decisions are made.

---

## Common mistakes

- saying "the model is biased" without explaining why
- saying "privacy is important" without linking it to personal data
- forgetting to explain who is affected
- giving a safeguard that does not match the risk
- ignoring human oversight in high-risk decisions
- treating accuracy as the only ethical concern
- assuming more data always makes the system fairer
- writing a general moral opinion instead of a scenario-based answer

---

## Emerging technologies and changing responsibilities

**SL focus: A4.4.1–A4.4.2.** Reassess a decision when the technology, affected people or available evidence changes. A safeguard that worked for a small trial may be inadequate after deployment at scale.

| Context | Issue to investigate | Reasoned response |
|---|---|---|
| Large AI services | Energy and water use, equipment manufacture and disposal | Measure impacts; consider smaller suitable models, efficient hardware and resource use |
| AI in online communication | Misleading generated material, amplification of harassment or biased recommendations | Make provenance clear, allow reporting and review, and assess who is disadvantaged |
| Augmented reality (AR) | A device overlays information on the real world while potentially capturing bystanders | Minimize capture, explain uses and limit storage; consider consent beyond the wearer |
| Virtual reality (VR) | Immersive services can collect movement and interaction data | Limit collection, secure sensitive records and provide accessible alternatives |
| Quantum computing | Future capabilities may affect some current cryptographic protections and widen access inequalities | Evaluate credible capability evidence and plan appropriate security transitions; do not assume every current encryption system is already broken |
| Pervasive AI decisions | People may be unable to challenge an inaccurate automated decision | Assign responsibility, explain relevant factors and provide a meaningful appeal route |

**Worked judgement:** AR navigation may help a visitor find a room, but persistent recording of everyone nearby creates a separate privacy cost. On-device processing and short retention can reduce that cost, while an accessible non-AR map supports people who cannot use the device. Review the policy if recordings start being used for a new purpose.

### Practice: reassess a deployment

A school expands a small AI help service to all students and starts retaining conversations indefinitely. Discuss two reasons to reassess its original consent and privacy arrangements.

<details><summary>Answer</summary>

More students may include different ages, needs and vulnerabilities, so the original notice or consent may not cover the expanded group. Indefinite retention changes the exposure and purpose of stored data, increasing the consequences of misuse or breach. Set an explained purpose, proportionate retention, access controls and routes to challenge or correct records.

</details>

---

## Detailed explanations and worked examples

Use these sections when you need another explanation or a different example. For a first pass, complete the core route above and then attempt the practice below.

### 3. Key Terms

| English Term | 中文解释 | Exam-style meaning |
|---|---|---|
| Bias | 偏差 / 偏见 | Systematic unfairness or distortion in data, model, or outcome |
| Data bias | 数据偏差 | Bias caused by unrepresentative, incomplete, or unfair data |
| Algorithmic bias | 算法偏差 | Bias caused or amplified by model design or algorithmic decisions |
| Historical bias | 历史偏差 | Bias caused by unfair patterns in past data |
| Sampling bias | 抽样偏差 | Bias caused when collected data does not represent the real population |
| Label bias | 标签偏差 | Bias caused by incorrect or unfair labels |
| Proxy variable | 代理变量 | Feature that indirectly represents a sensitive attribute |
| Sensitive attribute | 敏感属性 | Personal attribute such as health, ethnicity, gender, disability, or financial status |
| Fairness | 公平性 | Treating people or groups justly and avoiding unfair harm |
| Ethics | 伦理 | Principles about responsible and acceptable use of technology |
| Accountability | 问责 | Clear responsibility for decisions and harm |
| Transparency | 透明性 | Being open about how data/model/decisions are used |
| Explainability | 可解释性 | Ability to understand why a model produced an output |
| Privacy | 隐私 | Responsible collection, use, protection, sharing, and retention of personal data |
| Personal data | 个人数据 | Data that identifies a person directly or indirectly |
| Sensitive data | 敏感数据 | Data that can cause greater harm if exposed or misused |
| Consent | 同意 | Permission from a person to collect or use data |
| Data minimization | 数据最小化 | Collecting only the data needed for a clear purpose |
| Anonymization | 匿名化 | Removing identifying information so individuals cannot reasonably be identified |
| Pseudonymization | 假名化 | Replacing identifiers with codes while keeping a possible mapping |
| Retention | 保留期限 | How long data is kept |
| Human oversight | 人工监督 | Human review of model outputs, especially in important decisions |

---

### 4. Concept Explanation

<LangBlock>
<template #cn>

#### 中文讲解

Machine learning 会从 data 中学习 patterns。  
所以如果 data 本身有问题，model 也可能学到有问题的 pattern。

例如一个 hiring model 使用过去的招聘数据训练。  
如果过去的招聘本来就对某些 groups 不公平，那么 model 可能会把这种不公平继续学进去。

这就是 **bias（偏差/偏见）** 的核心问题：

```text
biased data → biased model → unfair prediction
```

Bias 不一定是程序员故意造成的。它可能来自：

```text
training data 不代表真实人群
labels 本身不公平
历史数据带有过去的不公平
features 选择不合理
model 在不同 groups 上表现差异很大
```

Machine learning 还会带来 ethical 和 privacy 问题。

Ethics 关注：

```text
这个系统是否公平？
谁负责错误？
用户是否知道 model 被使用？
model 的决定能不能解释？
是否应该让 model 做这个决定？
```

Privacy 关注：

```text
收集了什么 personal data？
有没有 consent？
是否只收集必要 data？
data 有没有加密和权限控制？
data 保存多久？
是否可能泄露或重新识别个人？
```

简单来说：

```text
bias = unfair or distorted pattern
ethics = responsible use and harm reduction
privacy = protect personal data and use it properly
```

</template>

<template #en>

#### English Explanation

Machine learning learns patterns from data.  
So if the data has problems, the model may learn problematic patterns too.

For example, a hiring model may be trained using past hiring data.  
If past hiring was unfair to some groups, the model may learn and repeat that unfairness.

This is the core problem of **bias**:

```text
biased data → biased model → unfair prediction
```

Bias is not always intentionally created by programmers. It may come from:

```text
training data not representing the real population
unfair or incorrect labels
historical data containing past unfairness
poor feature choice
different model performance across groups
```

Machine learning also creates ethical and privacy concerns.

Ethics asks:

```text
Is the system fair?
Who is responsible for mistakes?
Do users know the model is being used?
Can the decision be explained?
Should the model be making this decision?
```

Privacy asks:

```text
What personal data is collected?
Is there consent?
Is only necessary data collected?
Is data protected with encryption and access control?
How long is data kept?
Could data leak or be re-identified?
```

In simple terms:

```text
bias = unfair or distorted pattern
ethics = responsible use and harm reduction
privacy = protect personal data and use it properly
```

</template>
</LangBlock>

---

### 5. Why This Topic Matters

Machine learning systems can affect real people.

Examples:

```text
loan approval
job applicant screening
student risk prediction
medical screening
fraud detection
policing risk tools
insurance pricing
content moderation
recommendation systems
facial recognition
```

If the model is wrong or unfair, people may be harmed.

#### Possible Harms

```text
unfair rejection
loss of opportunity
incorrect medical support
privacy breach
discrimination
stress or stigma
financial loss
loss of trust
lack of explanation
over-reliance on automated decisions
```

#### Key Idea

A technically accurate model may still be ethically risky.

---

### 6. What Is Bias in ML?

Bias is a systematic distortion or unfairness in data, model behaviour, or outcomes.

#### Bias Can Affect

```text
who is represented in data
which labels are treated as correct
which features are used
how errors are distributed
which groups are harmed
how model outputs are interpreted
```

#### Example

A speech recognition model trained mostly on one accent may perform worse for users with other accents.

#### Strong Exam Phrase

Bias in machine learning can occur when training data, labels, features, or model decisions systematically produce inaccurate or unfair outcomes for certain groups.

---

### 7. Data Bias

Data bias happens when the training data is not fair, complete, or representative.

#### Causes

```text
some groups are missing or underrepresented
data comes from only one location or group
old data no longer represents current users
data collection method excludes some people
data contains historical unfairness
labels are subjective or inconsistent
```

#### Example

A face recognition model trained mostly on one demographic group may perform worse for other groups.

#### Effect

The model may work well for some people but poorly for others.

---

### 8. Sampling Bias

Sampling bias happens when the collected data does not represent the population where the model will be used.

#### Example

A school builds a student risk model using data from only high-performing schools.

If used in all schools, the model may not work well for schools with different resources or student needs.

#### Why It Matters

The model may learn patterns that only apply to the sample, not the wider population.

#### Mitigation

```text
collect data from diverse and relevant groups
check who is missing from the dataset
test performance across groups
update data when real users change
```

---

### 9. Historical Bias

Historical bias happens when past data reflects unfair real-world decisions.

#### Example

A hiring model trained on past hiring decisions may learn patterns from past discrimination.

Even if the algorithm is mathematically correct, it may repeat unfair history.

#### Key Idea

Historical data is not automatically fair data.

#### Mitigation

```text
review data sources
check historical decisions for unfairness
avoid blindly using past outcomes as ideal labels
use fairness testing
include human and ethical review
```

---

### 10. Label Bias

Label bias happens when the labels used for training are unfair, subjective, or incorrect.

#### Example

A dataset labels student behaviour as "problematic" based on inconsistent teacher reports.

If some groups are more likely to be reported for the same behaviour, the labels may be biased.

#### Effect

The model may learn to reproduce biased labels.

#### Mitigation

```text
define labels clearly
use reliable labelling process
review labels for consistency
involve domain experts
check label distribution across groups
```

---

### 11. Feature Bias and Proxy Variables

A proxy variable is a feature that indirectly represents another attribute.

#### Example

A model does not use income directly, but uses:

```text
postcode
school attended
shopping location
device type
```

These may indirectly reveal income or social background.

#### Risk

Even if sensitive attributes are removed, proxy variables may still cause unfair outcomes.

#### Exam Phrase

Removing a sensitive attribute does not always remove bias because other features may act as proxies for that attribute.

---

### 12. Algorithmic Bias

Algorithmic bias can occur when model design, optimization goals, or thresholds produce unfair outcomes.

#### Examples

```text
model optimizes overall accuracy but ignores minority group performance
threshold creates many false positives for one group
model is tuned on validation data that is not representative
recommendation algorithm reinforces narrow content exposure
```

#### Key Idea

Bias can come from both data and system design.

#### Mitigation

```text
use suitable evaluation metrics
evaluate across groups
review thresholds
monitor deployed model outcomes
include ethical review
```

---

### 13. Bias in Model Evaluation

A model may have high overall performance but poor performance for one group.

#### Example

```text
overall accuracy = 92%
group A accuracy = 96%
group B accuracy = 72%
```

#### Problem

Overall accuracy hides unequal performance.

#### Better Practice

Evaluate:

```text
performance across relevant groups
false positive rates across groups
false negative rates across groups
precision and recall across groups
real-world impact of errors
```

---

### 14. Fairness

Fairness means avoiding unjust or harmful treatment of people or groups.

#### Fairness Questions

```text
Does the model work equally well for different groups?
Are some groups more likely to receive negative predictions?
Are errors more harmful for some users?
Are sensitive or proxy features being used unfairly?
Can affected users challenge the decision?
```

#### Important

Fairness is not just a technical metric.  
It also depends on social context and consequences.

---

### 15. Ethics in Machine Learning

Ethics is about responsible and acceptable use of machine learning.

#### Ethical Questions

```text
Should this model be built?
Should this model be used for this decision?
Who may be harmed?
Who benefits?
Can the decision be explained?
Who is responsible if the model is wrong?
Can users appeal or correct errors?
Is data collected fairly?
```

#### Key Idea

Just because a model can be built does not mean it should be used.

---

### 16. Accountability

Accountability means someone is responsible for the system and its outcomes.

#### Why It Matters

If a model wrongly rejects a loan, flags a student, or affects medical support, users need to know:

```text
who made the system
who approved its use
who monitors it
who corrects errors
who handles complaints
who is responsible for harm
```

#### Good Practice

```text
clear ownership
audit logs
documentation
appeal process
human review
regular monitoring
```

---

### 17. Transparency

Transparency means being open about how data and models are used.

#### Examples

Users may need to know:

```text
that an ML system is being used
what data is collected
why data is collected
what the model is used for
who can access the data
how long data is kept
how to challenge a decision
```

#### Limitation

Full technical details may be hard to explain, but systems should still provide meaningful information.

---

### 18. Explainability

Explainability is the ability to understand why a model produced an output.

#### Why It Matters

Explainability helps:

```text
users understand decisions
developers debug errors
organizations check fairness
teachers/doctors/staff review outputs
regulators/auditors inspect systems
```

#### Example

A student risk model should not only say:

```text
high risk
```

It should ideally give useful reasons, such as:

```text
low attendance and missing assignments contributed to prediction
```

#### Limitation

Some models are more difficult to explain than others.

---

### 19. Human Oversight

Human oversight means humans review, monitor, or approve model outputs.

#### Needed Especially For

```text
medical decisions
student support decisions
loan approval
job screening
legal or policing decisions
insurance pricing
content moderation appeals
```

#### Why?

Models can be:

```text
wrong
biased
outdated
hard to explain
missing context
based on poor data
```

#### Good Use

ML should often support human decision-making rather than fully replace it in high-stakes contexts.

---

### 20. Automation Bias

Automation bias happens when people trust automated outputs too much.

#### Example

A teacher sees that an ML system labels a student as "high risk" and accepts it without reviewing context.

#### Risk

Humans may ignore their own judgement or other evidence.

#### Mitigation

```text
train users to question model outputs
show confidence and limitations
require human review
provide explanations
allow appeals
monitor decisions
```

---

### 21. Privacy in Machine Learning

Privacy means personal data should be collected, used, stored, shared, and deleted responsibly.

#### ML Privacy Risks

```text
large datasets may contain personal data
sensitive data may be exposed
data may be used without consent
data may be kept too long
data may be reused for a different purpose
model outputs may reveal private information
anonymized data may be re-identified
```

#### Key Idea

ML data often comes from databases, apps, sensors, websites, or user behaviour, so privacy must be considered from the start.

---

### 22. Personal Data and Sensitive Data

#### Personal Data

Personal data can identify a person directly or indirectly.

Examples:

```text
name
email
student ID
phone number
address
IP address
location history
face image
voice recording
account ID
purchase history
```

#### Sensitive Data

Sensitive data may cause greater harm if exposed or misused.

Examples:

```text
health data
financial data
grades
discipline records
biometric data
precise location
political or religious information
disability information
passport/identity data
```

#### Key Point

Sensitive data needs stronger protection and clearer justification.

---

### 23. Data Minimization

Data minimization means collecting only the data needed for a clear purpose.

#### Example

A movie recommendation system may need:

```text
watch history
ratings
genre preferences
```

It probably does not need:

```text
passport number
medical history
private messages
exact home address
```

#### Why It Matters

Less data reduces:

```text
privacy risk
breach impact
misuse risk
storage burden
legal/ethical responsibility
```

---

### 24. Consent and Purpose Limitation

Consent means users give permission for data collection or use.

Purpose limitation means data should be used only for the stated purpose.

#### Example

If a school collects attendance data for student support, it should not use it for unrelated marketing.

#### Good Practice

```text
explain what data is collected
explain why it is collected
get consent where needed
do not reuse data for unrelated purposes without proper permission
allow users to understand or challenge use
```

---

### 25. Anonymization and Pseudonymization

#### Anonymization

Anonymization removes identifying information so a person cannot reasonably be identified.

#### Pseudonymization

Pseudonymization replaces identifying information with a code.

Example:

```text
StudentID 10231 → Participant A17
```

A mapping may still exist, so identity could be recovered by someone with access to the mapping.

#### Difference

| Method | Identity Recovery |
|---|---|
| anonymization | should not be reasonably possible |
| pseudonymization | possible if mapping key exists |

#### Important

Anonymization can reduce risk, but it must be done carefully because re-identification may still be possible in some datasets.

---

### 26. Access Control and Encryption

ML datasets should be protected.

#### Access Control

Only authorized people should access data.

Examples:

```text
data scientists can access training data if needed
teachers can access only their students' relevant records
administrators manage permissions
external users cannot access raw data
```

#### Encryption

Encryption protects data confidentiality.

Use cases:

```text
data in transit
stored datasets
backups
model files if sensitive
logs
```

#### Key Idea

Privacy is not only about rules. It also needs technical protection.

---

### 27. Retention and Deletion

Retention means how long data is kept.

#### Good Practice

```text
do not keep data longer than necessary
delete old data securely
anonymize data when possible
define retention schedule
review stored datasets regularly
```

#### Example

A school ML project should not keep old student behaviour data forever without a clear reason.

#### Risk

Keeping unnecessary data increases harm if a breach happens.

---

### 28. Security and Privacy Link

Security and privacy are connected but different.

| Concept | Main Focus |
|---|---|
| Security | protect data from unauthorized access, loss, or damage |
| Privacy | responsible use of personal data |

#### Example

A dataset can be secure but still unethical if:

```text
it collects unnecessary personal data
users did not consent
data is used for a different purpose
data is kept forever
```

#### Key Idea

Good ML systems need both security and privacy.

---

### 29. High-stakes Decisions

High-stakes decisions can seriously affect people's lives.

Examples:

```text
medical diagnosis support
loan approval
job selection
student risk labelling
criminal justice risk tools
insurance pricing
immigration screening
```

#### Extra Care Needed

```text
strong evaluation
bias testing
privacy protection
human oversight
appeal process
explainability
documentation
monitoring after deployment
```

#### Key Idea

The higher the risk, the stronger the safeguards should be.

---

### 30. Reducing Bias and Ethical Risk

Possible methods:

```text
collect representative data
check data for missing groups
review labels for fairness
remove or carefully handle sensitive/proxy features
evaluate performance across groups
use suitable metrics, not only overall accuracy
monitor real-world outcomes
include human oversight
provide appeal mechanisms
document data sources and model limitations
```

#### Important

Bias cannot always be fully removed, but it can be identified, reduced, monitored, and managed.

---

### 31. Reducing Privacy Risk

Possible methods:

```text
collect only necessary data
get consent where needed
use clear purpose limitation
anonymize or pseudonymize data
limit access to authorized users
encrypt data and backups
delete data when no longer needed
avoid unnecessary sensitive features
audit data access
train staff on privacy responsibilities
```

#### Strong Exam Phrase

Privacy risk can be reduced through data minimization, consent, access control, encryption, anonymization or pseudonymization, and retention limits.

---

### 32. Worked Example: Hiring Model

Bias example: this scenario shows how historical data and proxy variables can create unfair decisions.

#### Scenario

A company trains a model using past hiring decisions.

#### Risks

```text
historical bias
biased labels
proxy variables such as school or postcode
lack of transparency
unfair rejection
difficulty appealing decision
```

#### Controls

```text
review training data for historical bias
test performance across groups
avoid unfair proxy features
use human review
provide explanation and appeal process
monitor outcomes after deployment
```

#### Key Point

Past decisions should not automatically be treated as fair labels.

---

### 33. Worked Example: Student Risk Prediction

Human oversight example: this scenario shows why predictions should support students, not automatically label or punish them.

#### Scenario

A school predicts which students are at risk of failing.

#### Possible Features

```text
attendance
assignment completion
previous scores
LMS activity
late submissions
```

#### Risks

```text
student privacy
unfair labelling
teacher over-reliance
bias against students with different backgrounds
stress or stigma
incorrect predictions
```

#### Good Use

Use the model to provide support, not punishment.

#### Controls

```text
data minimization
human review by teachers
clear explanation
privacy protection
fairness checks
appeal/correction process
```

---

### 34. Worked Example: Medical Screening

Human oversight example: this scenario shows why high-risk ML outputs should be reviewed by qualified professionals.

#### Scenario

A model helps identify possible disease signs in images.

#### Risks

```text
false negatives may delay treatment
false positives may cause stress
data may not represent all patient groups
medical data is sensitive
model may be difficult to explain
```

#### Controls

```text
expert medical review
strong evaluation across groups
privacy and security protection
clear limitations
human oversight
regular monitoring
```

#### Key Point

The model should support qualified professionals, not replace them without review.

---

### 35. Worked Example: Facial Recognition

Privacy example: this scenario shows how identification systems can affect consent, surveillance, and unequal accuracy.

#### Scenario

A system identifies people from images.

#### Risks

```text
privacy invasion
surveillance concerns
unequal accuracy across groups
false identification
lack of consent
misuse by organizations
```

#### Controls

```text
strict purpose limitation
consent or legal basis where required
bias testing across groups
human review for important decisions
strong access control
clear policies and transparency
```

---

### 36. Worked Example: Recommendation System

Transparency example: this scenario shows how recommendation systems can shape user behaviour and collect personal data.

#### Scenario

A platform recommends videos or products.

#### Risks

```text
filter bubbles
manipulation
privacy concerns from tracking behaviour
reinforcing harmful content
unfair targeting
over-collection of data
```

#### Controls

```text
data minimization
user controls
transparency about recommendations
content safety checks
monitor harmful outcomes
limit sensitive targeting
```

---

### 37. Worked Example: Fraud Detection

Safeguard example: this scenario shows how false positives, false negatives, privacy, and review processes connect.

#### Scenario

A bank model flags possible fraud.

#### Risks

```text
false positives block legitimate transactions
false negatives miss fraud
unfair flagging of some groups
privacy risk from financial data
lack of explanation to customer
```

#### Controls

```text
precision and recall evaluation
human or additional verification
monitor false positive rates across groups
protect transaction data
appeal or support process
```

---

### 38. Scenario Answer Bank

#### If Asked: “Explain bias in ML”

```text
Bias in ML occurs when the data, labels, features, model design, or use context systematically produces inaccurate or unfair outcomes for certain people or groups.
```

#### If Asked: “Explain why biased data is a problem”

```text
The model learns patterns from training data. If the training data is biased, incomplete, or unrepresentative, the model may learn biased patterns and make unfair or inaccurate predictions.
```

#### If Asked: “Explain privacy risk”

```text
ML systems may collect and process personal or sensitive data. If too much data is collected, used without consent, stored too long, or poorly protected, users may suffer privacy harm or data breach.
```

#### If Asked: “Recommend controls”

```text
The system should use representative data, evaluate performance across groups, minimize personal data collection, protect data with access control and encryption, provide human oversight, and allow review or appeal of important decisions.
```

#### If Asked: “Why human oversight?”

```text
Human oversight is important because ML predictions can be wrong, biased, hard to explain, or missing context. Humans can review high-risk decisions and reduce harm.
```

---

### 39. Detailed misconception table

| Mistake | Why it is wrong | Better understanding |
|---|---|---|
| ML is objective because it uses data | data can contain bias | models can reproduce unfair patterns |
| Removing sensitive fields removes all bias | proxy variables may remain | check indirect features |
| High accuracy means fair model | groups may have different error rates | evaluate across groups |
| Privacy only matters for names | indirect data can identify people | protect personal and sensitive data |
| Anonymization always removes all risk | re-identification can be possible | anonymize carefully |
| Ethics only matters after deployment | ethics should be considered from design stage | build responsibly |
| Human oversight is unnecessary if model is accurate | model can still be wrong or biased | review high-stakes decisions |
| More data is always better | more biased data can worsen bias | quality and representativeness matter |
| Users do not need to know ML is used | transparency matters | provide meaningful information |
| Accountability belongs to the computer | humans/organizations are responsible | define responsibility |

---

## 40. Guided Practice

### Practice 1: Bias Source

A face recognition system is trained mostly on one demographic group. What kind of problem may happen?

<details>
<summary>Suggested Answer</summary>

The model may perform worse for underrepresented groups. This is a data bias or sampling bias problem.

</details>

---

### Practice 2: Proxy Variable

A loan model does not use income, but uses postcode and school attended. Why might this still be risky?

<details>
<summary>Suggested Answer</summary>

These features may act as proxy variables for income or social background and could still cause unfair outcomes.

</details>

---

### Practice 3: Privacy Principle

A movie recommendation app asks for passport number. Which privacy principle is likely violated?

<details>
<summary>Suggested Answer</summary>

Data minimization, because passport number is not needed for movie recommendation.

</details>

---

### Practice 4: Human Oversight

Why should a medical ML model have human oversight?

<details>
<summary>Suggested Answer</summary>

Because incorrect predictions can seriously harm patients, and medical experts should review high-risk outputs and consider context.

</details>

---

### Practice 5: Accuracy and Fairness

A model has 92% overall accuracy but 70% accuracy for one group. What is the issue?

<details>
<summary>Suggested Answer</summary>

The overall result hides unequal performance. The model may be unfair or unreliable for that group.

</details>

---

## 41. Independent Practice

### Question 1

Define bias in machine learning.

### Question 2

Explain how biased training data can lead to biased model outputs.

### Question 3

Explain the difference between data bias and algorithmic bias.

### Question 4

Explain what a proxy variable is and why it can be risky.

### Question 5

Explain why high accuracy does not always mean a model is fair.

### Question 6

Define data minimization and give an ML example.

### Question 7

Explain the difference between anonymization and pseudonymization.

### Question 8

Explain why human oversight is important in high-stakes ML decisions.

### Question 9

Recommend three ways to reduce privacy risk in an ML system.

### Question 10

Recommend three ways to reduce bias or ethical risk in an ML system.

---

## 42. Exam-style Questions

### Question 1 [4 marks]

Explain how bias can enter a machine learning system.

<details>
<summary>Mark Scheme Style Answer</summary>

Bias can enter a machine learning system through unrepresentative training data, historical unfairness in past data, incorrect or subjective labels, poor feature selection, or proxy variables that indirectly represent sensitive attributes. The model may learn these biased patterns and produce unfair or inaccurate outcomes for some groups.

</details>

---

### Question 2 [5 marks]

A model has high overall accuracy but performs much worse for one group of users. Explain why this is an ethical concern.

<details>
<summary>Mark Scheme Style Answer</summary>

This is an ethical concern because the model may be unfair or less reliable for that group, even if the overall accuracy looks good. Users in that group may receive more incorrect decisions or be harmed more often. The system should be evaluated across relevant groups, not only by overall accuracy, and controls such as improved data, adjusted model design, and human oversight may be needed.

</details>

---

### Question 3 [6 marks]

A school wants to use ML to predict students at risk of failing. Discuss two privacy or ethical concerns and one control for each.

<details>
<summary>Mark Scheme Style Answer</summary>

One privacy concern is that the system may collect sensitive student data, such as grades, attendance, or behaviour records. A control is data minimization, collecting only data needed for support and protecting it with access control and encryption. One ethical concern is unfair labelling, where students may be treated negatively because of a prediction. A control is human oversight, so teachers review predictions and use them to provide support rather than punishment. The school should also check fairness across student groups and allow correction or appeal.

</details>

---

### Question 4 [6 marks]

Explain why removing sensitive attributes from a dataset may not fully remove bias.

<details>
<summary>Mark Scheme Style Answer</summary>

Removing sensitive attributes may not fully remove bias because other features can act as proxy variables. For example, postcode, school attended, device type, or shopping location may indirectly reveal income, social background, or other sensitive attributes. The model may still learn patterns that disadvantage some groups. Therefore, the dataset and model outputs should be tested for fairness, not only checked for direct sensitive fields.

</details>

---

### Question 5 [6 marks]

Recommend three methods to reduce privacy risk when using data for machine learning.

<details>
<summary>Mark Scheme Style Answer</summary>

Data minimization should be used so only necessary data is collected. Consent or a clear purpose should be established so users understand how their data is used. Access control and encryption should protect data from unauthorized access. Anonymization or pseudonymization can reduce identification risk. Retention limits should also be used so personal data is deleted or anonymized when no longer needed.

</details>

---

## 43. Practice task
### Activity 1: Bias Detective

Students review scenarios:

```text
speech model trained on one accent
hiring model trained on past hiring data
student risk model using home address
loan model with high accuracy but unequal group errors
```

For each, students identify:

```text
possible bias source
who may be harmed
one mitigation
```

---

### Activity 2: Privacy Review

Scenario:

```text
A study app wants to collect student name, attendance, grades, browsing history, location, passport number, parent income, and private messages.
```

Students decide:

```text
which data is necessary
which data is excessive
which data is sensitive
what privacy controls are needed
```

---

### Activity 3: Ethics Panel

Groups act as:

```text
developer
student/user
school/admin
parent/customer
privacy officer
teacher/domain expert
```

They debate whether an ML system should be used and what safeguards are required.

---

## 44. Independent practice
### Independent practice part A: Concept Explanation

In 6-8 sentences, explain why bias, ethics, and privacy matter in machine learning.

---

### Independent practice part B: Scenario Analysis

Choose one ML system:

```text
hiring model
student risk model
medical screening model
facial recognition system
loan approval model
recommendation system
fraud detection system
```

Write:

```text
1. possible data used
2. possible bias risk
3. possible privacy risk
4. possible ethical concern
5. three safeguards
```

---

### Independent practice part C: Misconception Correction

Correct these statements:

```text
Machine learning is always fair because it uses data.
Removing sensitive attributes removes all bias.
High overall accuracy proves the model is fair.
Unlabelled data cannot create privacy risk.
Human oversight is not needed if the model is accurate.
```

---

### Independent practice part D: Short Exam Answer

Answer in exam style:

```text
A company uses customer data to train a recommendation model. Explain two privacy risks and two methods to reduce those risks.
```

---

## 45. One-page Revision Summary

| Point | Summary |
|---|---|
| Bias | Systematic unfairness or distortion |
| Data bias | Data is incomplete, unrepresentative, or unfair |
| Historical bias | Past unfairness appears in training data |
| Sampling bias | Sample does not represent real users |
| Label bias | Labels are incorrect, subjective, or unfair |
| Proxy variable | Indirectly represents a sensitive attribute |
| Fairness | Avoid unfair harm across people/groups |
| Ethics | Responsible and acceptable use of ML |
| Accountability | Humans/organizations responsible for outcomes |
| Transparency | Users understand data/model use |
| Explainability | Model outputs can be meaningfully explained |
| Human oversight | Human review of important predictions |
| Privacy | Responsible handling of personal data |
| Data minimization | Collect only necessary data |
| Consent | Permission/clear basis for data use |
| Anonymization | Remove identifying information |
| Pseudonymization | Replace identifiers with codes |
| Retention | Keep data only as long as needed |
| Key exam phrase | Biased or unrepresentative data can lead to unfair model outputs, so ML systems need fairness testing, privacy protection, transparency, accountability, and human oversight |

---

## 46. Quick Self-test

Before moving on, students should be able to answer these:

1. What is bias in machine learning?
2. How can training data create bias?
3. What is a proxy variable?
4. Why can high accuracy still hide unfairness?
5. What is data minimization?
6. What is the difference between anonymization and pseudonymization?
7. Why is human oversight important?
8. What does accountability mean?
9. What is one privacy risk in ML?
10. Name three ways to reduce bias or privacy risk.
