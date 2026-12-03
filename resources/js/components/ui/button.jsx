import React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva } from 'class-variance-authority';
import { cn } from '../../lib/utils';

const styles = cva('ui-button', { variants: { variant: { default: 'button-dark', outline: 'button-outline', ghost: 'button-ghost' }, size: { default: '', sm: 'button-small' } }, defaultVariants: { variant: 'default', size: 'default' } });
export function Button({ asChild = false, variant, size, className, ...props }) { const Comp = asChild ? Slot : 'button'; return <Comp className={cn(styles({ variant, size }), className)} {...props} />; }
