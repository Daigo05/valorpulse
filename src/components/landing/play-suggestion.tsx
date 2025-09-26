"use client";

import { useFormState, useFormStatus } from 'react-dom';
import { getAgentSuggestions } from '@/app/actions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Loader2, Wand2 } from 'lucide-react';
import { AnimatedSection } from './animated-section';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

const initialState = {
  message: '',
  data: null,
  errors: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full btn-glow">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
      Get Suggestions
    </Button>
  );
}

export function PlaySuggestion() {
  const [state, formAction] = useFormState(getAgentSuggestions, initialState);
  const { toast } = useToast();
  
  useEffect(() => {
    if (state.message && state.message !== 'success') {
      toast({
        title: "Error",
        description: state.message,
        variant: "destructive",
      });
    }
  }, [state, toast]);

  return (
    <AnimatedSection className="py-20 lg:py-32 bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">Find Your Agent</h2>
          <p className="text-muted-foreground text-center mb-12">
            Describe your recent matches and playstyle, and our AI coach will suggest agents to help you climb.
          </p>

          <Card className="border-border/50 bg-background">
            <CardContent className="p-6">
              <form action={formAction} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="playHistory">Your Play History & Style</Label>
                  <Textarea
                    id="playHistory"
                    name="playHistory"
                    placeholder="e.g., 'I usually play duelist but have a low K/D. I often rush sites but get traded quickly. I won 3 out of my last 10 competitive games.'"
                    rows={5}
                    required
                  />
                   {state?.errors?.playHistory && <p className="text-sm text-destructive">{state.errors.playHistory[0]}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="preferredRole">Preferred Role (Optional)</Label>
                  <Select name="preferredRole">
                    <SelectTrigger id="preferredRole">
                      <SelectValue placeholder="Any Role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Duelist">Duelist</SelectItem>
                      <SelectItem value="Controller">Controller</SelectItem>
                      <SelectItem value="Initiator">Initiator</SelectItem>
                      <SelectItem value="Sentinel">Sentinel</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <SubmitButton />
              </form>
            </CardContent>
          </Card>

          {state.data && (
            <Card className="mt-8 border-primary/50 bg-background shadow-lg shadow-primary/10">
              <CardHeader>
                <CardTitle className="text-primary flex items-center gap-2">
                  <Wand2 /> AI-Powered Suggestions
                </CardTitle>
                <CardDescription>Based on your input, here are some agents you should try:</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-headline text-xl mb-2">Suggested Agents:</h4>
                  <div className="flex flex-wrap gap-2">
                    {state.data.suggestedAgents.map((agent: string) => (
                      <span key={agent} className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm font-medium">
                        {agent}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-headline text-xl mb-2">Reasoning:</h4>
                  <p className="text-muted-foreground whitespace-pre-wrap">{state.data.reasoning}</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </AnimatedSection>
  );
}
