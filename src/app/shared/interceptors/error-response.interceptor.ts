import { HttpErrorResponse, HttpHandlerFn, HttpInterceptorFn, HttpRequest } from "@angular/common/http";
import { catchError, throwError } from "rxjs";

// Esto se injectara para tratar los errores en las peticiones
// Aca la req y next no estan tipados
// export const ErroResponseInterceptor:HttpInterceptorFn = (req, next)=> next(req).pipe(
//     catchError(handleErrorResponse)
// )

// Aca vamos a tipar la req y next
export const ErroResponseInterceptor:HttpInterceptorFn = (req:HttpRequest<unknown>, next: HttpHandlerFn)=> next(req).pipe(
    catchError(handleErrorResponse)
)

function handleErrorResponse(error:HttpErrorResponse):ReturnType< typeof throwError> {
    const errorResponse = `Error code: ${error.status}, message: ${error.message}`;
    return throwError(()=> errorResponse);
}