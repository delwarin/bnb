CREATE OR REPLACE FUNCTION public.user_has_paid_order(_user_id UUID)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.orders
    WHERE user_id = auth.uid() AND user_id = _user_id AND status = 'paid'
  );
$$;