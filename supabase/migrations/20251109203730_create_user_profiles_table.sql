-- Create User Profiles Table
-- 
-- 1. New Tables
--    - profiles: Stores user profile information
--      - id (uuid, primary key) - references auth.users
--      - email (text) - user's email
--      - full_name (text) - user's full name
--      - profile_picture_url (text, nullable) - profile picture URL
--      - resume_url (text, nullable) - uploaded resume URL
--      - phone (text, nullable) - contact phone number
--      - location (text, nullable) - user's location (city, state)
--      - linkedin_url (text, nullable) - LinkedIn profile URL
--      - github_url (text, nullable) - GitHub profile URL
--      - portfolio_url (text, nullable) - personal website/portfolio URL
--      - bio (text, nullable) - short professional bio
--      - years_of_experience (integer, nullable) - total years of work experience
--      - current_title (text, nullable) - current job title
--      - skills (text[], nullable) - array of skills
--      - updated_at (timestamptz) - last update timestamp
--      - created_at (timestamptz) - creation timestamp
-- 
-- 2. Security
--    - Enable RLS on profiles table
--    - Add policy for users to read their own profile
--    - Add policy for users to update their own profile
--    - Add policy for users to insert their own profile

CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text NOT NULL,
  full_name text,
  profile_picture_url text,
  resume_url text,
  phone text,
  location text,
  linkedin_url text,
  github_url text,
  portfolio_url text,
  bio text,
  years_of_experience integer,
  current_title text,
  skills text[],
  updated_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can delete own profile"
  ON profiles FOR DELETE
  TO authenticated
  USING (auth.uid() = id);
