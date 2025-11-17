/*
  # Create companies and jobs tables

  ## Overview
  Sets up the core database schema for the AI-powered job posting platform.
  
  ## New Tables
  
  ### `companies`
  Stores information about hiring companies
  - `id` (uuid, primary key) - Unique identifier for each company
  - `name` (text, not null) - Company name
  - `description` (text) - Detailed company description
  - `created_at` (timestamptz) - Record creation timestamp
  
  ### `jobs`
  Stores job posting information
  - `id` (uuid, primary key) - Unique identifier for each job
  - `company_id` (uuid, foreign key) - References companies table
  - `title` (text, not null) - Job title
  - `description` (text, not null) - Full job description
  - `location` (text) - Job location (e.g., "Remote", "San Francisco, CA")
  - `salary_min` (integer) - Minimum salary range
  - `salary_max` (integer) - Maximum salary range
  - `remote_policy` (text) - Remote work policy (e.g., "Fully Remote", "Hybrid", "On-site")
  - `skills` (text[]) - Array of required skills/technologies
  - `created_at` (timestamptz) - Record creation timestamp
  
  ## Security
  - Enable RLS on both tables
  - Add public read-only policies (candidates can view jobs without authentication)
*/

-- Create companies table
CREATE TABLE IF NOT EXISTS companies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  created_at timestamptz DEFAULT now()
);

-- Create jobs table
CREATE TABLE IF NOT EXISTS jobs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text NOT NULL,
  location text,
  salary_min integer,
  salary_max integer,
  remote_policy text,
  skills text[],
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE jobs ENABLE ROW LEVEL SECURITY;

-- Create public read policies (anyone can view jobs)
CREATE POLICY "Anyone can view companies"
  ON companies
  FOR SELECT
  USING (true);

CREATE POLICY "Anyone can view jobs"
  ON jobs
  FOR SELECT
  USING (true);