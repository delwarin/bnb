REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.user_has_paid_order(uuid) FROM PUBLIC, anon;
-- authenticated keeps execute via RLS storage policy that uses it