-- Create enquiries table
CREATE TABLE public.enquiries (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  school TEXT NOT NULL,
  phone_number TEXT,
  requesting_phone_call BOOLEAN DEFAULT false,
  is_first_time_school BOOLEAN DEFAULT false,
  selected_programmes TEXT[],
  potential_dates TEXT,
  year_level_students TEXT,
  additional_notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;

-- Create policy to allow anyone to insert enquiries (public form)
CREATE POLICY "Anyone can insert enquiries" 
ON public.enquiries 
FOR INSERT 
WITH CHECK (true);

-- Create policy to allow reading enquiries (for admin access)
CREATE POLICY "Allow reading enquiries" 
ON public.enquiries 
FOR SELECT 
USING (true);

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_enquiries_updated_at
BEFORE UPDATE ON public.enquiries
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();