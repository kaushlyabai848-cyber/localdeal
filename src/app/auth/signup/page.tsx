import SignupForm from '@/components/auth/signup-form';

export default function SignupPage() {
  return (
    <div className="flex items-center justify-center py-12">
      <div className="mx-auto grid w-[400px] gap-6">
        <div className="grid gap-2 text-center">
          <h1 className="text-3xl font-bold font-headline">Sign Up</h1>
          <p className="text-balance text-muted-foreground">
            Create an account to start finding and sharing deals!
          </p>
        </div>
        <SignupForm />
      </div>
    </div>
  );
}
