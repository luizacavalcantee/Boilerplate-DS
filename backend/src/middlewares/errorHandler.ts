import { NextFunction, Request, Response } from 'express';
import { ZodError } from 'zod';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';

interface CustomError extends Error {
  status?: number;
  message: string;
}

const errorHandler = (
  error: CustomError,
  req: Request,
  res: Response,
  next: NextFunction,
): Response => {
  let status = error.status || 500;
  let message = error.message || 'Erro interno do servidor.';
  
  console.error(`[ERRO NA REQUISIÇÃO ${status}]`, req.method, req.path, error);

  if (error instanceof ZodError) {
    status = 400;
    const errors: string[] = [];
    for (const issue of error.issues) {
      errors.push(`${issue.path.join('.')} - ${issue.message}`);
    }
    message = `Erros de validação: ${errors.join(' | ')}`;
  }

  if (error instanceof PrismaClientKnownRequestError) {
    status = 400;

    if (error.code === 'P2025') {
      status = 404;
      message = 'Recurso não encontrado.';
    }
    
    if (error.code === 'P2002') {
        status = 409;
        const target = (error.meta as { target: string[] })?.target?.join(', ') || 'campo(s) único(s)';
        message = `Violação de campo único: ${target} já existe.`;
    }
    
    if (status === 400) {
        message = 'Erro no banco de dados. Verifique os dados fornecidos.';
    }
  }

  return res.status(status).json({
    status: 'error',
    message,
  });
};

export default errorHandler;