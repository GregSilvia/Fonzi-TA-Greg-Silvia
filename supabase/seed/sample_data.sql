/*
  This seed file provides sample data to get started quickly.
  Includes:
  - 4 companies (Acme Labs, TechFlow Systems, CloudNine Solutions, DataVerse Analytics)
  - 4 job postings (AI Engineer, Senior Backend Engineer, Full Stack Engineer, Data Engineer)

  Run this after migrations to populate the database with test data.
*/

INSERT INTO companies (id, name, description)
VALUES
(
  'a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d',
  'Acme Labs',
  'We are a cutting-edge AI company building the next generation of intelligent products. Our team combines deep technical expertise with a passion for innovation, working on problems that matter at the intersection of machine learning, natural language processing, and human-computer interaction.'
),
(
  'b2c3d4e5-f6a7-4b6c-9d0e-1f2a3b4c5d6e',
  'TechFlow Systems',
  'TechFlow Systems is a fast-growing fintech company revolutionizing payment infrastructure. We build scalable, secure systems that process billions of transactions monthly. Our engineering culture emphasizes code quality, system reliability, and continuous learning.'
),
(
  'c3d4e5f6-a7b8-4c7d-0e1f-2a3b4c5d6e7f',
  'CloudNine Solutions',
  'CloudNine Solutions provides enterprise cloud infrastructure and developer tools used by Fortune 500 companies. We are building the next generation of cloud-native platforms with a focus on developer experience, security, and performance at scale.'
),
(
  'd4e5f6a7-b8c9-4d8e-1f2a-3b4c5d6e7f8a',
  'DataVerse Analytics',
  'DataVerse Analytics empowers companies to make data-driven decisions through our advanced analytics platform. We combine cutting-edge data engineering with intuitive user experiences to help businesses unlock insights from their data.'
)
ON CONFLICT (id) DO NOTHING;

INSERT INTO jobs (
  id,
  company_id,
  title,
  description,
  location,
  salary_min,
  salary_max,
  remote_policy,
  skills,
  created_at
)
VALUES
(
  'd44a41cd-d0ea-4308-96e6-d045581d0697',
  'a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d',
  'AI Engineer',
  'We are looking for an experienced AI Engineer to join our growing team. You will work on building and deploying large language models, developing intelligent features for our platform, and collaborating with product teams to bring AI capabilities to our users.

Key Responsibilities:
- Design and implement LLM-powered features
- Train and fine-tune machine learning models
- Optimize model performance and inference speed
- Collaborate with cross-functional teams
- Stay current with latest AI research and techniques

Requirements:
- 3+ years of experience in machine learning or AI
- Strong programming skills in Python
- Experience with PyTorch or TensorFlow
- Understanding of NLP and transformer architectures
- Ability to work in a fast-paced environment

Nice to Have:
- Experience with production ML systems
- Knowledge of distributed training
- Contributions to open-source ML projects',
  'Remote (US)',
  150000,
  220000,
  'Fully Remote',
  ARRAY['Python', 'PyTorch', 'TensorFlow', 'AWS', 'Docker', 'Machine Learning', 'NLP', 'Deep Learning'],
  NOW()
),
(
  'e5f6a7b8-c9d0-4e9f-2a3b-4c5d6e7f8a9b',
  'b2c3d4e5-f6a7-4b6c-9d0e-1f2a3b4c5d6e',
  'Senior Backend Engineer',
  'Join TechFlow Systems as a Senior Backend Engineer to build highly scalable payment processing infrastructure. You will architect and implement critical systems that handle millions of transactions per day, ensuring reliability, security, and performance.

Key Responsibilities:
- Design and build distributed systems for payment processing
- Implement robust API services with high availability
- Optimize database performance and query efficiency
- Ensure system security and compliance standards
- Mentor junior engineers and conduct code reviews

Requirements:
- 5+ years of backend development experience
- Expert knowledge of Go or Java
- Strong understanding of distributed systems
- Experience with PostgreSQL and Redis
- Knowledge of microservices architecture

Nice to Have:
- Experience in fintech or payment systems
- Familiarity with Kubernetes and cloud infrastructure
- Understanding of financial regulations and compliance',
  'San Francisco, CA',
  170000,
  240000,
  'Hybrid (3 days on-site)',
  ARRAY['Go', 'Java', 'PostgreSQL', 'Redis', 'Kubernetes', 'Microservices', 'AWS', 'gRPC'],
  NOW()
),
(
  'f6a7b8c9-d0e1-4f0a-3b4c-5d6e7f8a9b0c',
  'c3d4e5f6-a7b8-4c7d-0e1f-2a3b4c5d6e7f',
  'Full Stack Engineer',
  'CloudNine Solutions is seeking a talented Full Stack Engineer to help build our next-generation developer platform. You will work on both frontend and backend systems, creating elegant solutions that delight developers worldwide.

Key Responsibilities:
- Build responsive, performant web applications
- Develop RESTful APIs and GraphQL services
- Implement real-time features and WebSocket connections
- Work with product and design teams on new features
- Write clean, maintainable, and well-tested code

Requirements:
- 4+ years of full stack development experience
- Proficiency in React and Node.js
- Strong understanding of TypeScript
- Experience with modern web technologies
- Excellent problem-solving skills

Nice to Have:
- Experience with Next.js or similar frameworks
- Knowledge of cloud platforms (AWS, GCP, Azure)
- Contributions to developer tools or open source
- Understanding of DevOps practices',
  'New York, NY',
  140000,
  200000,
  'Hybrid (2 days on-site)',
  ARRAY['React', 'Node.js', 'TypeScript', 'Next.js', 'PostgreSQL', 'GraphQL', 'Docker', 'AWS'],
  NOW()
),
(
  'a7b8c9d0-e1f2-4a1b-4c5d-6e7f8a9b0c1d',
  'd4e5f6a7-b8c9-4d8e-1f2a-3b4c5d6e7f8a',
  'Data Engineer',
  'DataVerse Analytics is looking for a Data Engineer to build and maintain our data infrastructure. You will design scalable data pipelines, optimize data storage, and enable analytics capabilities that power business insights for our customers.

Key Responsibilities:
- Build and maintain ETL/ELT data pipelines
- Design efficient data models and schemas
- Optimize data warehouse performance
- Implement data quality monitoring and validation
- Collaborate with data scientists and analysts

Requirements:
- 3+ years of data engineering experience
- Strong SQL skills and database knowledge
- Experience with Apache Spark or similar tools
- Proficiency in Python or Scala
- Understanding of data modeling principles

Nice to Have:
- Experience with Snowflake, BigQuery, or Redshift
- Knowledge of streaming data platforms (Kafka, Kinesis)
- Familiarity with dbt or similar transformation tools
- Understanding of data governance and security',
  'Austin, TX',
  130000,
  190000,
  'Remote (US)',
  ARRAY['Python', 'SQL', 'Apache Spark', 'Airflow', 'Snowflake', 'dbt', 'AWS', 'Kafka'],
  NOW()
)
ON CONFLICT (id) DO NOTHING;
